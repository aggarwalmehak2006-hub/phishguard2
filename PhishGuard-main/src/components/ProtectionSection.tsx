import { motion } from 'framer-motion';
import { Eye, Lock, RefreshCw, Phone, Shield, GraduationCap } from 'lucide-react';
import protectImage from '@/assets/protect-phones.jpg';

const protectionTips = [
  {
    icon: Eye,
    title: 'Verify the Sender',
    description: 'Always check the sender\'s email address carefully. Phishers often use addresses that look similar to legitimate ones.',
  },
  {
    icon: Lock,
    title: 'Enable Two-Factor Authentication',
    description: 'Add an extra layer of security to your accounts. Even if credentials are stolen, 2FA can prevent unauthorized access.',
  },
  {
    icon: RefreshCw,
    title: 'Keep Software Updated',
    description: 'Regular updates patch security vulnerabilities that phishers exploit. Enable automatic updates when possible.',
  },
  {
    icon: Phone,
    title: 'Verify Requests Independently',
    description: 'If you receive a suspicious request, contact the organization directly using official contact information.',
  },
  {
    icon: Shield,
    title: 'Use Security Software',
    description: 'Install reputable antivirus and anti-phishing tools that can detect and block malicious content.',
  },
  {
    icon: GraduationCap,
    title: 'Educate Yourself',
    description: 'Stay informed about the latest phishing techniques and share knowledge with colleagues and family.',
  },
];

export function ProtectionSection() {
  return (
    <section className="section-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Protect Yourself from Phishing
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Follow these essential security practices to stay safe online and protect 
            your personal information from cybercriminals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={protectImage}
                alt="Mobile security"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </motion.div>

          {/* Tips */}
          <div className="space-y-4 order-1 lg:order-2">
            {protectionTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-md group"
              >
                <div className="icon-container flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <tip.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
