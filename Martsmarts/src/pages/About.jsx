import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiHeart, FiUsers, FiAward, FiTrendingUp } from 'react-icons/fi';

const About = () => {
  const values = [
    {
      icon: FiTarget,
      title: 'Mission',
      description: 'To empower businesses with innovative solutions and strategic guidance that drive sustainable growth and success.',
    },
    {
      icon: FiEye,
      title: 'Vision',
      description: 'To be the leading partner for businesses seeking transformative growth and excellence in their respective industries.',
    },
    {
      icon: FiHeart,
      title: 'Values',
      description: 'Integrity, innovation, and client-centricity are at the core of everything we do.',
    },
  ];

  const team = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      description: '20+ years of experience in business strategy and innovation.',
    },
    {
      name: 'Jane Smith',
      role: 'CTO',
      description: 'Expert in technology solutions and digital transformation.',
    },
    {
      name: 'Mike Johnson',
      role: 'Head of Operations',
      description: 'Specialized in process optimization and efficiency.',
    },
  ];

  const achievements = [
    { icon: FiAward, number: '15+', label: 'Years of Excellence' },
    { icon: FiUsers, number: '200+', label: 'Satisfied Clients' },
    { icon: FiTrendingUp, number: '500+', label: 'Projects Delivered' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-primary-600 to-gray-900 dark:from-white dark:via-primary-400 dark:to-white bg-clip-text text-transparent">
              About MartSmarts
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We are a team of passionate professionals dedicated to helping businesses achieve their full potential through innovative solutions and strategic guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg">
                Founded in 2009, MartSmarts began with a simple mission: to help businesses navigate the complexities of modern markets and achieve sustainable growth.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg">
                Over the years, we've evolved into a trusted partner for companies across various industries, providing strategic consulting, innovative solutions, and expert guidance.
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Our commitment to excellence and client success has earned us a reputation for delivering results that exceed expectations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-video rounded-2xl shadow-2xl overflow-hidden relative bg-gradient-to-br from-primary-400 to-primary-600">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="MartSmarts team at work"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-xl"
              >
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">15+</div>
                <div className="text-gray-600 dark:text-gray-400">Years of Excellence</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-zinc-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="p-8 bg-white dark:bg-zinc-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-primary-600 dark:text-primary-400" size={32} />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white dark:bg-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Team</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Meet the experts behind MartSmarts
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-gray-50 dark:bg-zinc-900 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 overflow-hidden flex items-center justify-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 object-cover rounded-full"
                    />
                  ) : (
                    // Default avatar image if member.image does not exist
                    <img
                      src="https://ui-avatars.com/api/?name=MartSmarts&background=random&color=fff&size=128"
                      alt={member.name}
                      className="w-24 h-24 object-cover rounded-full"
                    />
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-primary-600 dark:text-primary-400 mb-3">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-400">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center text-white"
                >
                  <Icon size={48} className="mx-auto mb-4" />
                  <div className="text-5xl font-bold mb-2">{achievement.number}</div>
                  <div className="text-xl text-primary-100">{achievement.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

