import { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Upload, Camera, Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';

type ScanResult = 'safe' | 'suspicious' | 'dangerous' | null;

export default function QRScanner() {
  const [scanResult, setScanResult] = useState<ScanResult>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    // Simulate scan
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
          title: 'Safe',
          description: 'This QR code leads to a verified, safe destination.',
        };
      case 'suspicious':
        return {
          icon: AlertTriangle,
          color: 'text-amber-500',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          title: 'Suspicious',
          description: 'This QR code may lead to a potentially risky website. Proceed with caution.',
        };
      case 'dangerous':
        return {
          icon: XCircle,
          color: 'text-red-500',
          bg: 'bg-red-500/10',
          border: 'border-red-500/30',
          title: 'Dangerous',
          description: 'This QR code leads to a known phishing or malware site. Do not proceed!',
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
              <QrCode className="w-4 h-4" />
              QR Code Scanner
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Scan QR Codes Safely
            </h1>
            <p className="text-muted-foreground">
              Upload a QR code image or use your camera to scan and detect malicious URLs before visiting them.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto"
          >
            <div className="glass-card p-8">
              {/* Upload Area */}
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center mb-6 hover:border-primary/50 transition-colors">
                <QrCode className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                  Drag and drop a QR code image here, or click to upload
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button variant="outline" className="gap-2" onClick={handleScan}>
                    <Upload className="w-4 h-4" />
                    Upload Image
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleScan}>
                    <Camera className="w-4 h-4" />
                    Use Camera
                  </Button>
                </div>
              </div>

              {/* Scanning State */}
              {isScanning && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground">Scanning QR code...</p>
                </div>
              )}

              {/* Result */}
              {result && !isScanning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-6 rounded-xl ${result.bg} border ${result.border}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <result.icon className={`w-8 h-8 ${result.color}`} />
                    <span className={`text-xl font-bold ${result.color}`}>{result.title}</span>
                  </div>
                  <p className="text-muted-foreground">{result.description}</p>
                </motion.div>
              )}

              {/* Info */}
              <div className="mt-6 flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  All QR codes are analyzed in real-time against our database of known malicious URLs and phishing sites.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
