import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The difference between Pashmina and Cashmere",
    excerpt: "Understanding the subtle distinctions between these luxurious fibers and why pashmina remains the crown jewel of Himalayan textiles.",
    image: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=600&q=80",
    category: "Education",
    date: "Mar 15, 2024",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Nepalese Craftsmanship: A Living Heritage",
    excerpt: "Exploring the ancient techniques and family traditions that keep the art of pashmina weaving alive in modern Nepal.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    category: "Heritage",
    date: "Mar 10, 2024",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "Ethical Fashion: Why Sustainable Pashmina Matters",
    excerpt: "How choosing authentic, ethically-sourced pashmina supports artisan communities and preserves the environment.",
    image: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=600&q=80",
    category: "Sustainability",
    date: "Mar 5, 2024",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Handmade vs Machine-Made: The Texture of Truth",
    excerpt: "Why handcrafted pashmina offers unparalleled quality and how to spot the difference in your purchases.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80",
    category: "Guide",
    date: "Feb 28, 2024",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Styling Guide: 5 Ways to Wear a Pashmina",
    excerpt: "Versatile and timeless—discover elegant ways to drape your pashmina for every occasion, from casual to formal.",
    image: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=600&q=80",
    category: "Style",
    date: "Feb 20, 2024",
    readTime: "4 min read",
  },
  {
    id: 6,
    title: "The Artisan's Journey: From Goat to Garment",
    excerpt: "Follow the incredible transformation of raw pashmina wool into a finished luxury shawl through skilled hands.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    category: "Process",
    date: "Feb 15, 2024",
    readTime: "9 min read",
  },
];

const BlogJournal = () => {
  return (
    <section className="py-20 lg:py-28 bg-warmWhite relative overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-body tracking-[0.4em] text-gold uppercase font-semibold">
            Journal
          </span>
          <h2 className="text-3xl lg:text-4xl font-heading text-deepBrown mt-3 mb-4">
            Stories from the Himalayas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Insights into the art, culture, and heritage of Nepalese handicrafts
          </p>
        </motion.div>

        {/* Bento-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Feature Post (spans 2 columns) */}
          {blogPosts.slice(0, 2).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div className={`bg-card rounded-2xl lg:rounded-3xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500 ${index === 0 ? 'lg:flex' : ''}`}>
                  <div className={`${index === 0 ? 'lg:w-1/2' : ''} relative overflow-hidden`}>
                    <div className="aspect-[16/10] lg:aspect-auto lg:h-full">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <div className={`p-6 lg:p-8 ${index === 0 ? 'lg:w-1/2 lg:flex lg:flex-col lg:justify-center' : ''}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-softBeige text-deepBrown text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar size={12} />
                        {post.date}
                      </div>
                    </div>

                    <h3 className="text-xl lg:text-2xl font-heading text-deepBrown mb-3 group-hover:text-gold-dark transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className={`text-muted-foreground font-body leading-relaxed mb-4 ${
                      index === 0 ? 'lg:line-clamp-2' : 'line-clamp-2'
                    }`}>
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground font-body">
                        {post.readTime}
                      </span>
                      <span className="inline-flex items-center gap-2 text-deepBrown font-medium text-sm group-hover:gap-3 transition-all">
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}

          {/* Regular Posts */}
          {blogPosts.slice(2, 6).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 2) * 0.1 }}
              className="group"
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div className="bg-card rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 bg-softBeige text-deepBrown text-[10px] font-medium rounded-full">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-base lg:text-lg font-heading text-deepBrown mb-2 group-hover:text-gold-dark transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-body line-clamp-2 mb-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1 text-deepBrown font-medium">
                        Read <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/journal"
            className="inline-flex items-center gap-3 text-deepBrown font-body font-medium hover:text-gold-dark transition-colors group"
          >
            <span>View All Articles</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogJournal;
