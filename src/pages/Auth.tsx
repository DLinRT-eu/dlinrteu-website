import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertCircle, CheckCircle2, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { z } from 'zod';
import SEO from '@/components/SEO';
import { MFAVerification } from '@/components/auth/MFAVerification';

const loginSchema = z.object({
  email: z.string()
    .email('Invalid email address')
    .max(254, 'Email must be less than 254 characters'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be less than 128 characters'),
});

const signupSchema = z.object({
  email: z.string()
    .email('Invalid email address')
    .max(254, 'Email must be less than 254 characters'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be less than 128 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string().max(128, 'Password must be less than 128 characters'),
  firstName: z.string()
    .min(1, 'First name is required')
    .max(100, 'First name must be less than 100 characters')
    .trim(),
  lastName: z.string()
    .min(1, 'Last name is required')
    .max(100, 'Last name must be less than 100 characters')
    .trim(),
  dataProcessingConsent: z.boolean().refine(val => val === true, {
    message: 'You must consent to data processing to create an account'
  }),
  requestedRoles: z.array(z.enum(['reviewer', 'company'])).optional().default([]),
  newsletterOptIn: z.boolean().optional().default(false),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function Auth() {
  const navigate = useNavigate();
  const { user, loading: authLoading, signIn, signUp, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [showMFAVerification, setShowMFAVerification] = useState(false);
  const [mfaError, setMfaError] = useState<string | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Password visibility states
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Signup form state
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dataProcessingConsent, setDataProcessingConsent] = useState(false);
  const [requestedRoles, setRequestedRoles] = useState<('reviewer' | 'company')[]>([]);
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);

  // Detect existing AAL1 session that requires MFA elevation
  // (e.g. tab refresh during MFA, or direct navigation to /auth?mfa=required)
  useEffect(() => {
    if (!user || authLoading) return;
    let cancelled = false;
    (async () => {
      const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (cancelled) return;
      if (data?.currentLevel === 'aal1' && data?.nextLevel === 'aal2') {
        setShowMFAVerification(true);
      } else {
        // Already AAL2 or no MFA — redirect to dashboard
        navigate('/dashboard-home');
      }
    })();
    return () => { cancelled = true; };
  }, [user, authLoading, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setMfaError(null);
    
    try {
      const validation = loginSchema.parse({ 
        email: loginEmail.trim(), 
        password: loginPassword 
      });
      
      setLoading(true);
      
      const { error: signInError } = await signIn(validation.email, validation.password);
      
      if (signInError) {
        setError(signInError.message || 'Failed to sign in');
        return;
      }

      // Check if MFA is required
      const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (aalData?.currentLevel === 'aal1' && aalData?.nextLevel === 'aal2') {
        setShowMFAVerification(true);
        return; // Don't navigate yet
      }
      
      // No MFA required, proceed to dashboard
      navigate('/dashboard-home');
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.issues[0].message);
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMFAVerify = async (code: string) => {
    setMfaError(null);
    setLoading(true);

    try {
      const { data: factors } = await supabase.auth.mfa.listFactors();
      const factor = factors?.totp?.find((f) => f.status === 'verified');
      if (!factor) throw new Error('No verified MFA factor found');

      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
        factorId: factor.id,
      });
      if (challengeError) throw challengeError;

      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId: factor.id,
        challengeId: challenge.id,
        code,
      });
      if (verifyError) throw verifyError;

      navigate('/dashboard-home');
    } catch (error: any) {
      setMfaError(error?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleMFACancel = async () => {
    await signOut();
    setShowMFAVerification(false);
    setMfaError(null);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setWarning(null);
    
    try {
      const validation = signupSchema.parse({
        email: signupEmail.trim(),
        password: signupPassword,
        confirmPassword,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        dataProcessingConsent,
        requestedRoles,
        newsletterOptIn,
      });
      
      // Check if email is institutional and show warning if not
      const emailDomain = validation.email.toLowerCase().split('@')[1];
      const nonInstitutionalDomains = [
        'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com',
        'live.com', 'msn.com', 'aol.com', 'icloud.com',
        'protonmail.com', 'mail.com', 'zoho.com', 'yandex.com',
        'gmx.com', 'inbox.com', 'fastmail.com', 'hushmail.com'
      ];
      
      if (nonInstitutionalDomains.includes(emailDomain)) {
        // Show warning but allow signup to proceed
        setWarning('Note: Institutional email addresses (university, hospital, research center) are strongly preferred. Your account may require additional verification.');
      }
      
      setLoading(true);
      
      const { error: signUpError, userId: newUserId } = await signUp(
        validation.email,
        validation.password,
        {
          firstName: validation.firstName,
          lastName: validation.lastName,
          dataProcessingConsent: true,
          consentTimestamp: new Date().toISOString(),
          requestedRoles: validation.requestedRoles,
        }
      );
      
      if (signUpError) {
        setError(signUpError.message || 'Failed to create account');
        setWarning(null); // Clear warning if there's an error
      } else {
        // Best-effort newsletter handling (never blocks account creation).
        // GDPR Art. 6(1)(a): marketing consent is separate from account consent.
        if (validation.newsletterOptIn) {
          // Explicit opt-in: subscribe immediately.
          try {
            await supabase.functions.invoke('subscribe-newsletter', {
              body: {
                email: validation.email,
                firstName: validation.firstName,
                lastName: validation.lastName,
                consentGiven: true,
              },
            });
          } catch (newsletterErr) {
            console.warn('Newsletter subscription failed (non-blocking):', newsletterErr);
          }
        } else if (newUserId) {
          // No opt-in: send a one-time consent invite with a confirmation link.
          try {
            await supabase.functions.invoke('send-newsletter-consent-invite', {
              body: {
                userId: newUserId,
                email: validation.email,
                firstName: validation.firstName,
                lastName: validation.lastName,
              },
            });
          } catch (inviteErr) {
            console.warn('Newsletter consent invite failed (non-blocking):', inviteErr);
          }
        }
        setSuccessMessage('Account created! Please check your email to verify your account.');
        // Clear form
        setSignupEmail('');
        setSignupPassword('');
        setConfirmPassword('');
        setFirstName('');
        setLastName('');
        setDataProcessingConsent(false);
        setRequestedRoles([]);
        setNewsletterOptIn(false);
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.issues[0].message);
      } else {
        setError('An unexpected error occurred');
      }
      setWarning(null); // Clear warning if there's an error
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO 
        title="Sign In | DLinRT"
        description="Sign in or create an account to access the DLinRT platform. Track products, share experiences, and contribute to the radiotherapy deep learning community."
        canonical="https://dlinrt.eu/auth"
      />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">DLinRT.eu</CardTitle>
            <CardDescription className="text-center">
              Sign in to access the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            {showMFAVerification ? (
              <MFAVerification 
                onVerify={handleMFAVerify}
                onCancel={handleMFACancel}
                loading={loading}
                error={mfaError || undefined}
              />
            ) : (
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'signup')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
              
                <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your@email.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showLoginPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                        disabled={loading}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        tabIndex={-1}
                      >
                        {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>

                  <div className="text-center">
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => navigate('/reset-password')}
                      className="text-sm"
                    >
                      Forgot password?
                    </Button>
                  </div>
                </form>
              </TabsContent>
            
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  {successMessage && (
                    <Alert>
                      <CheckCircle2 className="h-4 w-4" />
                      <AlertDescription>{successMessage}</AlertDescription>
                    </Alert>
                  )}
                  
                  {warning && (
                    <Alert variant="default" className="border-amber-500 bg-amber-50 dark:bg-amber-950">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <AlertDescription className="text-amber-800 dark:text-amber-200">
                        {warning}
                      </AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input
                        id="first-name"
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input
                        id="last-name"
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="your@email.com"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="signup-password"
                        type={showSignupPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        required
                        disabled={loading}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPassword(!showSignupPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        tabIndex={-1}
                      >
                        {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Must contain uppercase, lowercase, number, and special character
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        disabled={loading}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        tabIndex={-1}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  
                  {/* Role Selection Section */}
                  <div className="space-y-3 rounded-lg border p-4 bg-muted/50">
                    <div className="space-y-1">
                      <Label className="text-sm font-medium">Desired Role(s) <span className="text-muted-foreground font-normal">(optional)</span></Label>
                      <p className="text-xs text-muted-foreground">
                        Select any additional roles you'd like to request. All role requests require admin approval. 
                        By default, you'll have basic user access to browse products.
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="role-user"
                          checked={true}
                          disabled={true}
                        />
                        <div className="space-y-0.5">
                          <label htmlFor="role-user" className="text-sm font-medium text-muted-foreground">
                            User (default)
                          </label>
                          <p className="text-xs text-muted-foreground">
                            Browse products, save favorites, view documentation
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="role-reviewer"
                          checked={requestedRoles.includes('reviewer')}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setRequestedRoles([...requestedRoles, 'reviewer']);
                            } else {
                              setRequestedRoles(requestedRoles.filter(r => r !== 'reviewer'));
                            }
                          }}
                          disabled={loading}
                        />
                        <div className="space-y-0.5">
                          <label htmlFor="role-reviewer" className="text-sm font-medium cursor-pointer">
                            Reviewer
                          </label>
                          <p className="text-xs text-muted-foreground">
                            Review and validate product information, participate in review rounds
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="role-company"
                          checked={requestedRoles.includes('company')}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setRequestedRoles([...requestedRoles, 'company']);
                            } else {
                              setRequestedRoles(requestedRoles.filter(r => r !== 'company'));
                            }
                          }}
                          disabled={loading}
                        />
                        <div className="space-y-0.5">
                          <label htmlFor="role-company" className="text-sm font-medium cursor-pointer">
                            Company Representative
                          </label>
                          <p className="text-xs text-muted-foreground">
                            Manage your company's product listings, certify product information
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* GDPR Consent Section */}
                  <div className="space-y-4 rounded-lg border p-4 bg-muted/50">
                    <div className="flex items-start space-x-3">
                      <Checkbox 
                        id="data-consent"
                        checked={dataProcessingConsent}
                        onCheckedChange={(checked) => setDataProcessingConsent(checked === true)}
                        required
                        disabled={loading}
                      />
                      <div className="space-y-1 leading-tight flex-1">
                        <label 
                          htmlFor="data-consent" 
                          className="text-sm font-medium cursor-pointer"
                        >
                          Data Processing Consent (Required) *
                        </label>
                        <p className="text-xs text-muted-foreground">
                          I hereby provide my <strong>explicit and informed consent</strong> for DLinRT.eu to collect, 
                          process, and store my personal data (name, email, and profile information) in accordance with 
                          the General Data Protection Regulation (GDPR) Article 6(1)(a). I understand that:
                        </p>
                        <ul className="text-xs text-muted-foreground list-disc pl-4 space-y-1 mt-2">
                          <li>My data will be used solely for platform functionality and communication</li>
                          <li>My data will be stored securely on EU-based Supabase servers</li>
                          <li>I can withdraw this consent at any time from my profile settings</li>
                          <li>Upon withdrawal, my data will be anonymized or deleted within 30 days</li>
                          <li>I have the right to access, rectify, or export my data at any time</li>
                        </ul>
                        <p className="text-xs text-muted-foreground mt-2">
                          For details, see our{' '}
                          <a href="/privacy" target="_blank" className="underline hover:text-foreground">
                            Privacy Policy
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                    {!dataProcessingConsent && !successMessage && (
                      <Alert variant="default" className="bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800">
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                        <AlertDescription className="text-xs text-amber-800 dark:text-amber-200">
                          You must provide consent to process your personal data to use this platform.
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>

                  {/* Newsletter opt-in (separate, unchecked by default — GDPR Art. 6(1)(a)) */}
                  <div className="flex items-start space-x-3 rounded-lg border p-4">
                    <Checkbox
                      id="newsletter-optin"
                      checked={newsletterOptIn}
                      onCheckedChange={(checked) => setNewsletterOptIn(checked === true)}
                      disabled={loading}
                    />
                    <div className="space-y-1 leading-tight flex-1">
                      <label htmlFor="newsletter-optin" className="text-sm font-medium cursor-pointer">
                        Subscribe to the DLinRT newsletter <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <p className="text-xs text-muted-foreground">
                        Occasional updates on new products, evidence reviews, and platform changes.
                        You can unsubscribe at any time from any email or your profile settings.
                      </p>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={loading || !dataProcessingConsent}>
                    {loading ? 'Creating account...' : 'Create Account'}
                  </Button>
                </form>
              </TabsContent>
              </Tabs>
            )}
          </CardContent>
        </Card>

        {/* Role Guides Section */}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground mb-3">
            New to DLinRT? Learn about the different roles:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/reviewer/guide">Reviewer Guide</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/company/guide">Company Guide</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/roles">All Roles</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
