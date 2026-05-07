import { motion } from 'framer-motion';
import { Mail, Smartphone, Phone, Target, Copy, Building2 } from 'lucide-react';

const phishingTypes = [
  {
    icon: Mail,
    title: 'Email Phishing',
    description: 'The most common type - fraudulent emails that appear to be from legitimate organizations asking for sensitive information.',
    color: 'bg-blue-500/15 text-blue-400',
  },
  {
    icon: Smartphone,
    title: 'Smishing (SMS Phishing)',
    description: 'Text messages containing malicious links or requests for personal information claiming to be from trusted sources.',
    color: 'bg-green-500/15 text-green-400',
  },
  {
    icon: Phone,
    title: 'Vishing (Voice Phishing)',
    description: 'Phone calls from scammers impersonating legitimate organizations to trick victims into revealing sensitive data.',
    color: 'bg-purple-500/15 text-purple-400',
  },
  {
    icon: Target,
    title: 'Spear Phishing',
    description: 'Targeted attacks aimed at specific individuals or organizations, using personalized information to appear legitimate.',
    color: 'bg-red-500/15 text-red-400',
  },
  {
    icon: Copy,
    title: 'Clone Phishing',
    description: 'Duplicates of legitimate emails with malicious links or attachments replacing the original safe content.',
    color: 'bg-amber-500/15 text-amber-400',
  },
  {
    icon: Building2,
    title: 'Whaling',
    description: 'High-profile attacks targeting executives and senior officials to gain access to sensitive corporate information.',
    color: 'bg-cyan-500/15 text-cyan-400',
  },
];

export function PhishingTypesSection() {
  return (
    <section className="section-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Types of Phishing Attacks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Understanding different phishing methods is the first step to protecting yourself
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phishingTypes.map((type, index) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group"
            >
              <div className={`w-12 h-12 rounded-xl ${type.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                <type.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                {type.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {type.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
