import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const checklist = [
  'Enable two-factor authentication on all accounts',
  'Use unique, strong passwords for each service',
  'Verify sender addresses before clicking links',
  'Keep software and systems up to date',
];

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-cta relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Shield className="w-4 h-4" />
            Take Action Now
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Stay One Step Ahead of Cybercriminals
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't wait until it's too late. Implement these security measures today and protect your digital life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button size="lg" variant="outline" className="gap-2 px-8">
            <AlertTriangle className="w-5 h-5" />
            Report Phishing
          </Button>
          <Button size="lg" className="btn-glow gap-2 px-8">
            <Shield className="w-5 h-5" />
            Get Protected Now
          </Button>
        </motion.div>

        {/* Security Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto glass-card p-6"
        >
          <h3 className="text-xl font-bold text-center mb-6">Quick Security Checklist</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {checklist.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
