import React, { useEffect, useRef } from 'react';

interface Feature {
  icon: string;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  link: string;
  hoverShadow: string;
}

interface IntroductionPageProps {
  onNavigate?: (page: string) => void;
}

const IntroductionPage: React.FC<IntroductionPageProps> = ({ onNavigate }) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent, card: HTMLDivElement) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    cardRefs.current.forEach((card) => {
      if (card) {
        const handler = (e: MouseEvent) => handleMouseMove(e, card);
        card.addEventListener('mousemove', handler);
        return () => card.removeEventListener('mousemove', handler);
      }
    });
  }, []);

  const features: Feature[] = [
    {
      icon: 'smart_toy',
      iconColor: 'text-violet',
      iconBg: 'bg-violet/10',
      title: 'Autonomous AI Agents',
      description:
        'Deploy intelligent agents that monitor markets 24/7, executing trades based on your predefined strategies and real-time data analysis.',
      link: 'Configure Agents',
      hoverShadow: 'hover:shadow-violet/10',
    },
    {
      icon: 'monitoring',
      iconColor: 'text-teal',
      iconBg: 'bg-teal/10',
      title: 'Portfolio Optimization',
      description:
        'Our AI continuously analyzes your asset allocation, providing recommendations to maximize returns and minimize risk based on your profile.',
      link: 'Analyze Portfolio',
      hoverShadow: 'hover:shadow-teal/10',
    },
    {
      icon: 'insights',
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10',
      title: 'Predictive Insights',
      description:
        'Leverage machine learning models to get ahead of market trends. Receive actionable insights on potential opportunities and emerging risks.',
      link: 'View Insights',
      hoverShadow: 'hover:shadow-primary/10',
    },
  ];

  return (
    <div className="flex h-screen">
      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-end whitespace-nowrap border-b border-gray-200 dark:border-gray-800 px-8 py-4 bg-background-light dark:bg-background-dark flex-shrink-0">
          <div className="flex items-center justify-end gap-4">
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8t4IVKkzVtHYV4ylENM2IaUl93Z4yHQaxDDhCVdz7T5kFO3628SKjVrsgLexNwD0JqkcnVCg5Mm50Qc2U3CTP41S4WBi_ha1Xpf8ODuSRB2Lo2oyMlF1DWMYErb8KbpC_SQbD55ZRND1EgVh0DGhXZJZQepKaTd5QLS0UNlsy6r5MxW9wNOrzEeRmpEfjFMwde-eZfQOOB6Et_qpEF332gRb3UmZCCBL4kkdaYzdGPKfjB0vLBehnNDtzGdG6lejuPgIA6zzbK0KM")',
              }}
            />
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto gradient-bg">
          <div className="p-8">
            <div className="max-w-7xl mx-auto space-y-16">
              {/* Hero Section */}
              <div className="flex flex-col lg:flex-row items-center justify-center gap-12 text-center lg:text-left min-h-[400px]">
                <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
                  <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight tracking-tighter">
                    Welcome to <span className="text-primary">Qubic</span> AI
                  </h1>
                  <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-xl">
                    Harness the power of artificial intelligence to automate your crypto trading, optimize your
                    portfolio, and achieve your financial goals with unprecedented precision.
                  </p>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => onNavigate?.('dashboard')}
                      className="bg-primary text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Explore Dashboard
                    </button>
                    <button className="text-gray-600 dark:text-gray-300 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
                <div className="lg:w-1/2 flex items-center justify-center relative">
                  <svg
                    className="w-full h-auto max-w-lg animate-float-slow"
                    viewBox="0 0 500 500"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="lineGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#9B5DE5', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#00F5D4', stopOpacity: 1 }} />
                      </linearGradient>
                      <filter height="200%" id="glow" width="200%" x="-50%" y="-50%">
                        <feGaussianBlur result="coloredBlur" stdDeviation="5" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <circle cx="250" cy="250" fill="url(#lineGrad)" filter="url(#glow)" opacity="0.8" r="50" />
                    <circle cx="250" cy="250" fill="#101622" opacity="0.5" r="40" />
                    <path d="M245 240 L255 250 L245 260 Z" fill="#00F5D4" />
                    <path
                      d="M 250 200 Q 150 150, 100 250 T 250 300"
                      fill="none"
                      opacity="0.6"
                      stroke="url(#lineGrad)"
                      strokeWidth="2"
                    />
                    <path
                      d="M 250 200 Q 350 150, 400 250 T 250 300"
                      fill="none"
                      opacity="0.6"
                      stroke="url(#lineGrad)"
                      strokeWidth="2"
                    />
                    <path
                      d="M 200 250 Q 150 350, 250 400 T 300 250"
                      fill="none"
                      opacity="0.6"
                      stroke="url(#lineGrad)"
                      strokeWidth="2"
                    />
                    <path
                      d="M 300 250 Q 350 350, 250 400 T 200 250"
                      fill="none"
                      opacity="0.6"
                      stroke="url(#lineGrad)"
                      strokeWidth="2"
                    />
                    <circle cx="150" cy="150" fill="#00F5D4" opacity="0.9" r="10" />
                    <circle cx="350" cy="150" fill="#9B5DE5" opacity="0.9" r="12" />
                    <circle cx="120" cy="320" fill="#00F5D4" opacity="0.9" r="8" />
                    <circle cx="380" cy="320" fill="#9B5DE5" opacity="0.9" r="15" />
                    <circle cx="250" cy="70" fill="#00F5D4" opacity="0.9" r="9" />
                    <line opacity="0.3" stroke="#9B5DE5" strokeWidth="1" x1="250" x2="150" y1="250" y2="150" />
                    <line opacity="0.3" stroke="#00F5D4" strokeWidth="1" x1="250" x2="350" y1="250" y2="150" />
                    <line opacity="0.3" stroke="#00F5D4" strokeWidth="1" x1="250" x2="120" y1="250" y2="320" />
                    <line opacity="0.3" stroke="#9B5DE5" strokeWidth="1" x1="250" x2="380" y1="250" y2="320" />
                    <line opacity="0.2" stroke="white" strokeWidth="0.5" x1="150" x2="350" y1="150" y2="150" />
                  </svg>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    ref={(el) => { cardRefs.current[index] = el; }}
                    className={`bg-white/5 dark:bg-card-dark border border-gray-200/5 dark:border-white/10 rounded-xl p-6 flex flex-col card-glow transition-all duration-300 hover:shadow-2xl ${feature.hoverShadow} hover:-translate-y-1`}
                  >
                    <div className={`mb-4 size-12 ${feature.iconBg} flex items-center justify-center rounded-lg`}>
                      <span className={`material-symbols-outlined text-3xl ${feature.iconColor}`}>
                        {feature.icon}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                      {feature.description}
                    </p>
                    <a className="group text-teal font-semibold text-sm flex items-center gap-2" href="#">
                      {feature.link}{' '}
                      <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Dashboard Preview */}
              <div
                ref={(el) => { cardRefs.current[3] = el; }}
                className="bg-white/5 dark:bg-card-dark border border-gray-200/5 dark:border-white/10 rounded-xl p-8 lg:p-12 flex flex-col md:flex-row items-center gap-8 card-glow"
              >
                <div className="md:w-1/2">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Visualize Your Success</h2>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">
                    Track your performance with our advanced, interactive dashboard. Customize widgets, view historical
                    data, and see your AI's impact on your portfolio's growth in real-time.
                  </p>
                  <button 
                    onClick={() => onNavigate?.('dashboard')}
                    className="bg-teal text-background-dark font-semibold py-2 px-5 rounded-lg hover:bg-teal/90 transition-colors"
                  >
                    Go to Dashboard
                  </button>
                </div>
                <div className="md:w-1/2 w-full">
                  <div className="aspect-video bg-gradient-to-br from-violet/20 to-teal/20 p-4 rounded-lg border border-white/10">
                    <div className="w-full h-full flex flex-col gap-2">
                      <div className="h-1/3 flex gap-2">
                        <div className="w-2/3 bg-white/5 rounded animate-pulse" />
                        <div className="w-1/3 bg-white/5 rounded animate-pulse" />
                      </div>
                      <div className="h-2/3 bg-white/5 rounded animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center py-12">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-3">
                  Ready to Elevate Your Financial Strategy?
                </h2>
                <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                  Join thousands of users who are transforming their financial future with Qubic Coin AI. Get started
                  in minutes and unlock the full potential of your assets.
                </p>
                <button className="bg-violet text-white font-bold py-3 px-8 rounded-lg hover:bg-violet/90 transition-colors shadow-lg shadow-violet/20">
                  Create Your First AI Agent
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IntroductionPage;
