import { motion } from 'framer-motion';
import { Clock, ArrowRight, TrendingUp, AlertTriangle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import newsHacker from '@/assets/news-hacker.jpg';
import newsAi from '@/assets/news-ai.jpg';
import newsHealthcare from '@/assets/news-healthcare.jpg';

const featuredArticle = {
  image: newsHacker,
  tag: 'Critical Alert',
  title: 'Major Banking Phishing Campaign Targets Millions',
  description: 'Security researchers have uncovered a sophisticated phishing operation targeting customers of major banks across North America and Europe.',
  date: 'January 28, 2026',
  readTime: '5 min read',
};

const sideArticles = [
  {
    image: newsAi,
    tag: 'Technology',
    title: 'New AI-Powered Phishing Detection Tool Released',
    date: 'January 27, 2026',
    readTime: '4 min read',
  },
  {
    image: newsHealthcare,
    tag: 'Data Breach',
    title: 'Healthcare Provider Data Breach Affects 2.3 Million Patients',
    date: 'January 26, 2026',
    readTime: '6 min read',
  },
];

const trendingTopics = [
  { title: 'SMS Phishing (Smishing) on the Rise', reports: '2.4K reports' },
  { title: 'QR Code Phishing Scams', reports: '1.8K reports' },
  { title: 'Cryptocurrency Phishing', reports: '1.5K reports' },
];

export function NewsSection() {
  return (
    <section className="section-dark">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <TrendingUp className="w-4 h-4" />
            Latest Updates
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Cybersecurity News & Alerts
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay informed about the latest phishing threats and security breaches
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article + Grid */}
          <div className="lg:col-span-2 space-y-6">
            {/* Featured */}
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card overflow-hidden group"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-48 md:h-auto overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="tag-critical absolute top-4 left-4">
                    {featuredArticle.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <Clock className="w-4 h-4" />
                    <span>{featuredArticle.date}</span>
                    <span>•</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {featuredArticle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {featuredArticle.description}
                  </p>
                  <Button variant="outline" size="sm" className="gap-2">
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.article>

            {/* Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sideArticles.map((article, index) => (
                <motion.article
                  key={article.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card overflow-hidden group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className={`absolute top-3 left-3 ${article.tag === 'Technology' ? 'tag-tech' : 'tag-breach'}`}>
                      {article.tag}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Clock className="w-3 h-3" />
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <button className="flex items-center gap-1 text-xs text-primary mt-3 hover:gap-2 transition-all">
                      Read more <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Threat */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
                <h3 className="font-semibold">Active Threat</h3>
                <span className="text-xs text-muted-foreground ml-auto">Updated 2 hours ago</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                New phishing campaign targeting tax filers. Be cautious of emails claiming to be from the IRS.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                View Details
              </Button>
            </motion.div>

            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-primary" />
                <h3 className="font-semibold">Trending Topics</h3>
              </div>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <button
                    key={topic.title}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-left group"
                  >
                    <div>
                      <p className="text-sm font-medium group-hover:text-primary transition-colors">
                        {topic.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{topic.reports}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
