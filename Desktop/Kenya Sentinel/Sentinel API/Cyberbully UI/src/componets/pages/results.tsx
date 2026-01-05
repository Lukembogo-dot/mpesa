import React from 'react';
import Navbar from '../nav/navbar';
import Footer from '../nav/footer';
import Results from '../analyzed_results/results';

type Props = { filter?: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' | 'MIXED' };

const ResultsPage: React.FC<Props> = ({ filter }) => {
  return (
    <>
      <div className="relative z-20">
        <Navbar />
      </div>
      <div className="min-h-screen bg-gray-900 text-white">
        <Results filter={filter} />
      </div>
      <Footer />
    </>
  );
};

export default ResultsPage;