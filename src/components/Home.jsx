import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Row, Col } from 'antd';
import {
  RocketOutlined,
  TeamOutlined,
  PhoneOutlined,
  BarChartOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CountUp from 'react-countup';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    // Hero animation
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );

    // Features animation
    gsap.fromTo(
      '.feature-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
        },
      }
    );

    // Stats animation
    gsap.fromTo(
      '.stat-number',
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
        },
      }
    );
  }, []);

  const features = [
    {
      icon: <TeamOutlined className="text-4xl text-blue-500" />,
      title: 'Customer Management',
      description:
        'Efficiently manage all your customer data in one place with advanced filtering and search capabilities.',
    },
    {
      icon: <PhoneOutlined className="text-4xl text-green-500" />,
      title: 'Call Logging',
      description:
        'Track all customer interactions with detailed call logs and follow-up reminders.',
    },
    {
      icon: <BarChartOutlined className="text-4xl text-purple-500" />,
      title: 'Analytics Dashboard',
      description:
        'Get insights with beautiful charts and graphs to monitor your customer relationships.',
    },
    {
      icon: <RocketOutlined className="text-4xl text-orange-500" />,
      title: 'Bulk Import',
      description:
        'Import customer data quickly from Excel files with duplicate prevention.',
    },
  ];

  const stats = [
    { number: 10000, label: 'Customers Managed' },
    { number: 50000, label: 'Calls Logged' },
    { number: 99, label: 'Satisfaction Rate (%)' },
    { number: 24, label: 'Support Available (hrs/day)' },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center"
      >
        <RocketOutlined className="text-6xl text-blue-500 bg-white p-6 rounded-2xl shadow-2xl animate-float mb-6" />

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-800 mb-4">
          Smart <span className="text-blue-500">CRM</span> Solution
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-8">
          Transform your customer relationships with our powerful and intuitive CRM platform. Manage contacts, track interactions, and grow your business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link to="/app/dashboard">
            <Button className="h-12 px-8 text-lg bg-blue-500 hover:bg-blue-600 border-none">
              Get Started <ArrowRightOutlined />
            </Button>
          </Link>
          <Button
  className="h-12 px-8 text-lg border border-blue-500 text-blue-500 hover:bg-blue-100 rounded-lg"
  onClick={() => window.open("https://youtu.be/8Xd4gHK_vBw?si=fTczpN8Frl2VpqkU", "_blank")}
>
  View Demo (Just Try To Make my OWN..)
</Button>

        </div>

        <ArrowDownOutlined
          className="text-4xl text-gray-400 animate-bounce mt-6 cursor-pointer"
          onClick={() => featuresRef.current.scrollIntoView({ behavior: 'smooth' })}
        />

        {/* Background elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-30 animate-pulse-slow animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-200 rounded-full opacity-25 animate-pulse-slow animation-delay-2000"></div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage customer relationships effectively
          </p>
        </div>

        <Row gutter={[32, 32]}>
          {features.map((feature, index) => (
            <Col xs={24} md={12} key={index}>
              <Card
                className="feature-card h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:bg-linear-to-r from-blue-50 to-indigo-50"
                bodyStyle={{ padding: '32px' }}
              >
                <div className="text-center">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 px-4 bg-linear-to-r from-blue-500 to-purple-600">
        <div className="max-w-6xl mx-auto text-center text-white mb-16">
          <h2 className="text-4xl font-bold mb-4">Trusted by Businesses Worldwide</h2>
          <p className="text-xl opacity-90">Join thousands of satisfied customers</p>
        </div>

        <Row gutter={[32, 32]}>
          {stats.map((stat, index) => (
            <Col xs={12} md={6} key={index}>
              <div className="text-center stat-number">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <CountUp end={stat.number} duration={2} separator="," />
                </div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            </Col>
          ))}
        </Row>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-none shadow-2xl bg-linear-to-r from-green-400 to-blue-500">
            <div className="py-12">
              <CheckCircleOutlined className="text-6xl text-white mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p className="text-xl text-blue-900 font-bold mb-8 max-w-2xl mx-auto">
                Join thousands of businesses that use our CRM to grow their customer relationships
              </p>
              <Link to="/app/dashboard">
                <Button className="h-12 px-8 text-lg bg-white text-blue-500 border-none hover:bg-gray-100 font-semibold">
                  Start Free Trial <ArrowRightOutlined />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
