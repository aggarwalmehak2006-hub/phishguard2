import { motion } from 'framer-motion';

const stats = [
  {
    value: '90%',
    label: 'of data breaches start with phishing',
    color: 'text-primary',
  },
  {
    value: '3.4B',
    label: 'phishing emails sent daily',
    color: 'text-primary',
  },
  {
    value: '$4.9M',
    label: 'average cost of a data breach',
    color: 'text-primary',
  },
];

export function StatsSection() {
  return (
    <section className="relative py-16 -mt-32 z-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="stats-card text-center"
            >
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                {stat.value}
              </div>
              <p className="text-sm md:text-base text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
