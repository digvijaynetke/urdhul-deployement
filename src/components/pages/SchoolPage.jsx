import PageHero from '../PageHero';
import backImage from '../../images/back.jpg';

const SchoolPage = () => {
  const educationInstitutions = [
    { id: 1, name: 'जिल्हा परिषद शाळा', type: 'प्राथमिक', contact: '९७६३२८९०९२' },
    { id: 2, name: 'माध्यमिक विद्यालय', type: 'माध्यमिक', contact: '९४२०३६१५५५' },
  ];

  const healthInstitutions = [
    { id: 1, name: 'उपकेंद्र', type: 'प्राथमिक उपचार', contact: '८३२९६१२९४०' },
    { id: 2, name: 'वैद्यकीय दवाखाना', type: 'खासगी', contact: '९०७५२०११२०' },
  ];

  return (
    <div>
      <PageHero 
        title="संस्था माहिती" 
        subtitle="शैक्षणिक व आरोग्य संस्था" 
        image={backImage}
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Educational Institutions */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-teal-800">
                शैक्षणिक संस्था यादी
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-teal-800 text-white">
                      <th className="border border-gray-300 px-4 py-3 text-right">क्र.</th>
                      <th className="border border-gray-300 px-4 py-3 text-right">संस्थेचे नाव</th>
                      <th className="border border-gray-300 px-4 py-3 text-right">प्रकार</th>
                      <th className="border border-gray-300 px-4 py-3 text-right">संपर्क</th>
                    </tr>
                  </thead>
                  <tbody>
                    {educationInstitutions.map((inst, index) => (
                      <tr key={inst.id} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-4 text-right font-semibold">{index + 1}</td>
                        <td className="border border-gray-300 px-4 py-4 text-right">{inst.name}</td>
                        <td className="border border-gray-300 px-4 py-4 text-right">{inst.type}</td>
                        <td className="border border-gray-300 px-4 py-4 text-right">{inst.contact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Health Institutions */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-teal-800">
                आरोग्य संस्था यादी
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-teal-800 text-white">
                      <th className="border border-gray-300 px-4 py-3 text-right">क्र.</th>
                      <th className="border border-gray-300 px-4 py-3 text-right">संस्थेचे नाव</th>
                      <th className="border border-gray-300 px-4 py-3 text-right">प्रकार</th>
                      <th className="border border-gray-300 px-4 py-3 text-right">संपर्क</th>
                    </tr>
                  </thead>
                  <tbody>
                    {healthInstitutions.map((inst, index) => (
                      <tr key={inst.id} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-4 text-right font-semibold">{index + 1}</td>
                        <td className="border border-gray-300 px-4 py-4 text-right">{inst.name}</td>
                        <td className="border border-gray-300 px-4 py-4 text-right">{inst.type}</td>
                        <td className="border border-gray-300 px-4 py-4 text-right">{inst.contact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default SchoolPage;
