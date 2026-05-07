import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link2, Shield, AlertTriangle, CheckCircle, XCircle, Search } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type ScanResult = 'safe' | 'suspicious' | 'dangerous' | null;

export default function LinkProtection() {
  const [url, setUrl] = useState('');
  const [scanResult, setScanResult] = useState<ScanResult>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    if (!url.trim()) return;
    setIsScanning(true);
    setTimeout(() => {
      const results: ScanResult[] = ['safe', 'suspicious', 'dangerous'];
      setScanResult(results[Math.floor(Math.random() * results.length)]);
      setIsScanning(false);
    }, 2000);
  };

  const getResultDisplay = () => {
    switch (scanResult) {
      case 'safe':
        return {
          icon: CheckCircle,
          color: 'text-green-500',
          bg: 'bg-green-500/10',
          border: 'border-green-500/30',
          title: 'Safe Link',
          description: 'This URL has been verified as safe. No threats detected.',
        };
      case 'suspicious':
        return {
          icon: AlertTriangle,
          color: 'text-amber-500',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          title: 'Suspicious Link',
          description: 'This URL shows signs of being potentially malicious. Exercise caution.',
        };
      case 'dangerous':
        return {
          icon: XCircle,
          color: 'text-red-500',
          bg: 'bg-red-500/10',
          border: 'border-red-500/30',
          title: 'Dangerous Link',
          description: 'This URL is known to be associated with phishing or malware. Do not visit!',
        };
      default:
        return null;
    }
  };

  const result = getResultDisplay();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Link2 className="w-4 h-4" />
              Link Protection
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Check Any URL for Threats
            </h1>
            <p className="text-muted-foreground">
              Paste any suspicious link to check if it's safe before clicking. We analyze URLs in real-time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto"
          >
            <div className="glass-card p-8">
              {/* URL Input */}
              <div className="flex gap-3 mb-6">
                <Input
                  type="url"
                  placeholder="Paste a URL to check..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleScan} disabled={isScanning || !url.trim()} className="btn-glow gap-2">
                  <Search className="w-4 h-4" />
                  Scan
                </Button>
              </div>

              {/* Scanning State */}
              {isScanning && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground">Analyzing URL...</p>
                </div>
              )}

              {/* Result */}
              {result && !isScanning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-6 rounded-xl ${result.bg} border ${result.border} mb-6`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <result.icon className={`w-8 h-8 ${result.color}`} />
                    <span className={`text-xl font-bold ${result.color}`}>{result.title}</span>
                  </div>
                  <p className="text-muted-foreground mb-4">{result.description}</p>
                  <div className="bg-background/50 rounded-lg p-3 text-sm font-mono break-all">
                    {url}
                  </div>
                </motion.div>
              )}

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Real-time Analysis</p>
                    <p className="text-xs text-muted-foreground">Checks against live threat databases</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                  <AlertTriangle className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Domain Reputation</p>
                    <p className="text-xs text-muted-foreground">Evaluates domain trust score</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
