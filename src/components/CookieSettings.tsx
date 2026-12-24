
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { setCookieConsent, getCookieConsent } from '@/utils/cookieUtils';

interface CookieSettingsProps {
  onClose: (accepted?: boolean) => void;
}

const CookieSettings: React.FC<CookieSettingsProps> = ({ onClose }) => {
  const existingConsent = getCookieConsent();
  const [analyticsEnabled, setAnalyticsEnabled] = useState(existingConsent?.analytics ?? false);

  const handleSave = () => {
    setCookieConsent({ analytics: analyticsEnabled });
    onClose(true);
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl" aria-describedby="cookie-settings-description">
        <DialogHeader>
          <DialogTitle>Cookie Preferences</DialogTitle>
          <div id="cookie-settings-description" className="sr-only">
            Manage your cookie preferences and privacy settings
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">Essential Cookies</h3>
              <p className="text-sm text-gray-600 mb-2">
                Necessary cookies remember your consent choice and support site hosting. They cannot be disabled.
              </p>
              <div className="flex items-center justify-between">
                <Label htmlFor="essential" className="text-sm">Website functionality</Label>
                <Switch id="essential" checked={true} disabled />
              </div>
            </div>
            
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">Visit statistics</h3>
              <p className="text-sm text-gray-600 mb-2">
                DLinRT's own visit counter has been removed. Lovable counts visits for us without
                identifying you. We record clicks and other actions for every visitor, unless your
                browser sends a Global Privacy Control signal.
              </p>
              <div className="bg-gray-50 p-3 rounded text-xs text-gray-600 mb-3">
                <strong>What Lovable records for us:</strong> Pages visited, referring source, country,
                browser, operating system, device type, time on page, page speed, errors and clicks.<br/>
                <strong>Retention:</strong> Detailed data for 90 days; daily summaries for one year.<br/>
                <strong>Your preference:</strong> The switch below does not change these Lovable statistics.
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="analytics" className="text-sm">DLinRT analytics preference</Label>
                <Switch 
                  id="analytics" 
                  checked={analyticsEnabled}
                  onCheckedChange={setAnalyticsEnabled}
                />
              </div>
            </div>
          </div>
          
          <div className="text-xs text-gray-500">
            <p className="mb-2">
              <strong>Your Rights:</strong> You can change the saved DLinRT preference at any time by
              clicking "Cookie Settings" in the website footer. For privacy questions or data requests,
              contact us at info@dlinrt.eu.
            </p>
            <p>
              Read the Privacy Policy for full details about Lovable's visit statistics and your choices.
            </p>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button onClick={handleCancel} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-[#00A6D6] hover:bg-[#00A6D6]/90">
              Save Preferences
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CookieSettings;
