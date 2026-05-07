import { motion } from 'framer-motion';
import { AlertCircle, Link2, UserX, Paperclip, Gift, Users } from 'lucide-react';
import phishingExample from '@/assets/phishing-example.jpg';

const redFlags = [
  {
    icon: AlertCircle,
    title: 'Urgent or Threatening Language',
    description: 'Messages creating a sense of urgency like "Your account will be closed" or "Immediate action required"',
  },
  {
    icon: Link2,
    title: 'Suspicious Links',
    description: 'Hover over links to check if the URL matches the supposed sender. Look for misspellings or unusual domains',
  },
  {
    icon: UserX,
    title: 'Requests for Personal Information',
    description: 'Legitimate organizations never ask for passwords, SSN, or credit card details via email',
  },
  {
    icon: Paperclip,
    title: 'Unexpected Attachments',
    description: 'Be wary of attachments you weren\'t expecting, especially .exe, .zip, or document files with macros',
  },
  {
    icon: Gift,
    title: 'Too Good to Be True Offers',
    description: 'Lottery wins, inheritance claims, or unrealistic job offers are classic phishing tactics',
  },
  {
    icon: Users,
    title: 'Generic Greetings',
    description: 'Emails starting with "Dear Customer" instead of your name may indicate a mass phishing attempt',
  },
];

export function RedFlagsSection() {
  return (
    <section className="section-dark">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={phishingExample}
                alt="Phishing example"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Red Flags: How to Spot a Phishing Attempt
              </h2>
              <p className="text-muted-foreground mb-8">
                Stay vigilant and learn to recognize these common warning signs
              </p>
            </motion.div>

            <div className="space-y-4">
              {redFlags.map((flag, index) => (
                <motion.div
                  key={flag.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl bg-card/50 border border-border/30 hover:border-destructive/30 transition-colors"
                >
                  <div className="icon-container-red">
                    <flag.icon className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{flag.title}</h3>
                    <p className="text-sm text-muted-foreground">{flag.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
