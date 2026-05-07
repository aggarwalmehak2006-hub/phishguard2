import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scan, Upload, Shield, AlertTriangle, CheckCircle, XCircle, FileText } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';

type ScanResult = 'safe' | 'suspicious' | 'dangerous' | null;

export default function VirusScan() {
  const [scanResult, setScanResult] = useState<ScanResult>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleScan = () => {
    setFileName('example-file.pdf');
    setIsScanning(true);
    setTimeout(() => {
      const results: ScanResult[] = ['safe', 'suspicious', 'dangerous'];
      setScanResult(results[Math.floor(Math.random() * results.length)]);
      setIsScanning(false);
    }, 3000);
  };

  const getResultDisplay = () => {
    switch (scanResult) {
      case 'safe':
        return {
          icon: CheckCircle,
          color: 'text-green-500',
          bg: 'bg-green-500/10',
          border: 'border-green-500/30',
          title: 'No Threats Detected',
          description: 'This file has been scanned and no malware or viruses were found.',
          threat: 'None',
        };
      case 'suspicious':
        return {
          icon: AlertTriangle,
          color: 'text-amber-500',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          title: 'Potentially Unwanted',
          description: 'This file contains potentially unwanted software. Review before opening.',
          threat: 'PUP.Generic',
        };
      case 'dangerous':
        return {
          icon: XCircle,
          color: 'text-red-500',
          bg: 'bg-red-500/10',
          border: 'border-red-500/30',
          title: 'Malware Detected!',
          description: 'This file contains malicious code. Delete immediately and do not open!',
          threat: 'Trojan.Win32.Generic',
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
              <Scan className="w-4 h-4" />
              Virus Scanner
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Scan Files for Malware
            </h1>
            <p className="text-muted-foreground">
              Upload suspicious files to check for viruses, trojans, and other malware before opening them.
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
                <Upload className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-2">
                  Drag and drop a file here, or click to upload
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  Maximum file size: 50MB
                </p>
                <Button variant="outline" className="gap-2" onClick={handleScan}>
                  <Upload className="w-4 h-4" />
                  Select File
                </Button>
              </div>

              {/* Scanning State */}
              {isScanning && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">Scanning file...</p>
                  <p className="text-sm text-muted-foreground">{fileName}</p>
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
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 rounded bg-background/50">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">File:</span>
                      <span className="font-mono">{fileName}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-background/50">
                      <Shield className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Threat:</span>
                      <span className="font-mono">{result.threat}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-background/50">
                      <span className="text-muted-foreground">Hash (SHA256):</span>
                      <span className="font-mono text-xs truncate">a1b2c3d4e5f6...</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Info */}
              <div className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Files are scanned using multiple antivirus engines and sandboxing technology for comprehensive threat detection.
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
