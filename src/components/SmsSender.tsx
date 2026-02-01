import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { Send, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { containsBadWords } from '@/lib/badWords';

interface SMSResponse {
  id: string;
  status: string;
  [key: string]: any;
}

export function SmsSender() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState<SMSResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const API_KEY =
    'uk_KxdvuIaxUaodYe4LaLrpyBjZs1qWVTPSQGbTYwi_GHx_M4FZKVpzqlGlHmnqwhcJ';
  const API_URL = 'https://api.httpsms.com/v1/messages/send';
  const SENDER_NUMBER = '+212721593587'; // Your Android device number with httpSMS app

  const sendSMS = async () => {
    // Validation
    if (!phone.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a phone number',
        variant: 'destructive',
      });
      return;
    }

    if (!message.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a message',
        variant: 'destructive',
      });
      return;
    }

    // Check for bad words
    const badWordsCheck = containsBadWords(message);
    if (badWordsCheck.found) {
      toast({
        title: 'Inappropriate Content Detected',
        description: 'ماتخسرش الهضرة.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    const payload = {
      from: SENDER_NUMBER,
      to: phone,
      content: message,
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to send SMS');
      }

      const json = await res.json();
      setResponse(json);
      toast({
        title: 'Success',
        description: 'SMS sent successfully!',
        variant: 'default',
      });
    } catch (err: any) {
      setError(err.message);
      toast({
        title: 'Error',
        description: err.message || 'Failed to send SMS',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-4">
      <Card className="w-full max-w-md overflow-hidden transition-all duration-300 hover:shadow-xl">
        <div className="bg-primary py-6 px-4 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground">
            ⵜⴰⴱⵔⴰⵜ ⴼⴰⴱⵓⵔ MESSAGE FABOR
          </h2>
          <p className="text-sm text-primary-foreground/80">
            ⴰⵣⴻⵏ ⵙⵎⵙ SIFT SMS via API
          </p>
        </div>

        <CardContent className="p-6 space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="phone"
              className="text-sm font-medium text-foreground/80"
            >
              Recipient Phone Number
            </label>
            <Input
              id="phone"
              placeholder="0600000000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-foreground/80"
            >
              Message Content
            </label>
            <Textarea
              id="message"
              placeholder="Type your message here..."
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="resize-none transition-all duration-200 focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <Button
            onClick={sendSMS}
            disabled={loading || !phone.trim() || !message.trim()}
            className="w-full transition-all duration-300"
          >
            {loading ? (
              <span className="flex items-center">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </span>
            ) : (
              <span className="flex items-center">
                <Send className="mr-2 h-4 w-4" /> Send SMS
              </span>
            )}
          </Button>

          {response && (
            <div className="bg-green-50 border border-green-200 rounded-md p-3 text-green-700 text-sm animate-fade-in">
              <div className="flex items-start">
                <CheckCircle2 className="h-5 w-5 mr-2 flex-shrink-0 text-green-500" />
                <div>
                  <p className="font-medium">Message sent successfully!</p>
                  <p className="text-xs mt-1 text-green-600">
                    ID: {response.id}
                  </p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3 text-red-700 text-sm animate-fade-in">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 mr-2 flex-shrink-0 text-red-500" />
                <p className="font-medium">Error: {error}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
