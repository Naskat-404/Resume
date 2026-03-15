import {
  BuildingOfficeIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  UserIcon
} from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <main className="min-h-screen p-4 sm:p-8 md:p-12 print:p-0 flex justify-center bg-gray-100 dark:bg-neutral-900 print:bg-white">
      {/* A4 Container */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white dark:bg-neutral-800 print:bg-white shadow-2xl print:shadow-none overflow-hidden flex flex-col sm:flex-row rounded-lg print:rounded-none">

        {/* Sidebar */}
        <aside className="w-full sm:w-1/3 bg-slate-50 dark:bg-neutral-900/50 print:bg-slate-50 p-6 sm:p-8 flex flex-col gap-8 border-r border-gray-200 dark:border-neutral-700 print:border-gray-200">

          {/* Header Content for Mobile / Sidebar space */}
          <div className="mt-4">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white print:text-slate-900 tracking-tight leading-tight">
              Anas Ahmed <br className="hidden sm:block" /> Sirelkhatim
            </h1>
            <p className="mt-2 text-lg font-medium text-blue-600 dark:text-blue-400 print:text-blue-600">
              Data & Business Analyst
            </p>
          </div>

          {/* Contact Information */}
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 dark:border-neutral-700 print:border-slate-200 pb-2">
              Contact
            </h2>
            <div className="flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600">
              <div className="flex items-center gap-3">
                <MapPinIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span>Riyadh, Saudi Arabia</span>
              </div>
              <div className="flex items-center gap-3">
                <BuildingOfficeIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span>Iqama Holder • Available Now</span>
              </div>
              <div className="flex items-center gap-3">
                <PhoneIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span>+966 56 815 8580</span>
              </div>
              <div className="flex items-center gap-3 break-all">
                <EnvelopeIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span>sirelkhatimanas@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <UserIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span>LinkedIn Profile / GitHub</span>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 dark:border-neutral-700 print:border-slate-200 pb-2">
              Technical Skills
            </h2>

            <div className="flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600">
              <div>
                <strong className="block text-slate-800 dark:text-white print:text-slate-800 font-semibold mb-1">Data & Analysis</strong>
                <span>Python, SQL, NumPy / Pandas, Scikit-learn, Matplotlib / Seaborn</span>
              </div>
              <div>
                <strong className="block text-slate-800 dark:text-white print:text-slate-800 font-semibold mb-1">BI & Visualisation</strong>
                <span>Tableau, IBM Cognos, Microsoft Excel</span>
              </div>
              <div>
                <strong className="block text-slate-800 dark:text-white print:text-slate-800 font-semibold mb-1">CRM & Platforms</strong>
                <span>Salesforce (Certified), WordPress / Divi</span>
              </div>
              <div>
                <strong className="block text-slate-800 dark:text-white print:text-slate-800 font-semibold mb-1">Environments</strong>
                <span>Jupyter Notebook, Anaconda / Spyder</span>
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 dark:border-neutral-700 print:border-slate-200 pb-2">
              Education
            </h2>
            <div className="text-sm">
              <h3 className="font-semibold text-slate-800 dark:text-white print:text-slate-800 leading-snug">BSc Computer Science</h3>
              <p className="text-blue-600 dark:text-blue-400 print:text-blue-600 font-medium text-xs mt-1 mb-1">Major: Data Science</p>
              <p className="text-slate-500 dark:text-slate-400 print:text-slate-500">Multimedia University, Malaysia</p>
              <p className="text-slate-500 dark:text-slate-400 print:text-slate-500 mt-2 text-xs">
                <strong>Coursework:</strong> ML, Data Mining, Database Systems, Statistical Analysis, Software Engineering
              </p>
            </div>
          </section>

          {/* Languages */}
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 dark:border-neutral-700 print:border-slate-200 pb-2">
              Languages
            </h2>
            <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600">
              <div className="flex justify-between items-center">
                <span>English</span>
                <span className="text-xs font-semibold px-2 py-1 bg-slate-200 dark:bg-neutral-700 print:bg-slate-200 rounded-full">Native</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Arabic</span>
                <span className="text-xs font-semibold px-2 py-1 bg-slate-200 dark:bg-neutral-700 print:bg-slate-200 rounded-full">Fluent</span>
              </div>
            </div>
          </section>

        </aside>

        {/* Main Content */}
        <main className="w-full sm:w-2/3 p-6 sm:p-10 flex flex-col gap-8">

          {/* Professional Summary */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white print:text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-slate-600 text-justify">
              Junior Data and Reporting Analyst with a background in sales operations and CRM management. Skilled in Python, SQL, Tableau, Excel, and Salesforce with hands-on experience analysing pipeline and business data to drive decisions. Delivered retail analytics insights across 246,000+ transactions that shaped category-level business recommendations — the kind of work typically assigned to mid-level analysts. Certified in Salesforce Sales Operations and IBM Data Analytics. Iqama holder seeking an entry-level data or reporting role in KSA.
            </p>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white print:text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
              Professional Experience
            </h2>

            <div className="flex flex-col gap-6">
              {/* Job 1 */}
              <div className="print-break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white print:text-slate-800">
                    Business Development Representative
                  </h3>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400 print:text-blue-600">
                    CT Event Asia • Kuala Lumpur • 2025
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600 space-y-1.5">
                  <li className="pl-1">Segmented target accounts by industry, company size, and seniority to prioritise highest-conversion prospect profiles.</li>
                  <li className="pl-1">Tracked and analysed pipeline data in Salesforce CRM, monitoring conversion rates across engagement stages to identify drop-off points.</li>
                  <li className="pl-1">Gathered qualitative data from C-suite and VP-level conversations to identify recurring pain points and improve targeting criteria.</li>
                  <li className="pl-1">Monitored outreach performance metrics — contact rates, response rates, and conversions — to evaluate and adjust campaign strategy.</li>
                </ul>
              </div>

              {/* Job 2 */}
              <div className="print-break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white print:text-slate-800">
                    Frontend Developer
                  </h3>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400 print:text-blue-600">
                    Top Operative AI • Kuala Lumpur • 2022
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600 space-y-1.5">
                  <li className="pl-1">Developed and customised client websites using WordPress and the Divi page builder framework.</li>
                  <li className="pl-1">Assisted with front-end layout design and quality assurance testing of web deliverables.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white print:text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
              Key Projects
            </h2>

            <div className="grid grid-cols-1 gap-4">
              <div className="bg-slate-50 dark:bg-neutral-800/50 print:bg-slate-50 border border-slate-100 dark:border-neutral-700 print:border-slate-100 p-4 rounded-xl print-break-inside-avoid shadow-sm print:shadow-none">
                <h3 className="font-bold text-slate-800 dark:text-white print:text-slate-800 mb-1">
                  QVI Retail Analytics — Chips Category Customer Behaviour
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Python</span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Pandas</span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Matplotlib / Seaborn</span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Excel</span>
                </div>
                <ul className="list-disc list-outside ml-4 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600 space-y-1">
                  <li>Analysed 246,740 transactions across 71,287 customers over 12 months; performed end-to-end data cleaning (outlier removal, date conversion, regex feature engineering) and identified top revenue segments — Budget Older Families ($156.9k) and Mainstream Young Singles/Couples ($147.6k).</li>
                  <li>Delivered five strategic recommendations to a category manager covering promotional prioritisation, range optimisation, and seasonal inventory planning.</li>
                </ul>
              </div>

              <div className="bg-slate-50 dark:bg-neutral-800/50 print:bg-slate-50 border border-slate-100 dark:border-neutral-700 print:border-slate-100 p-4 rounded-xl print-break-inside-avoid shadow-sm print:shadow-none">
                <h3 className="font-bold text-slate-800 dark:text-white print:text-slate-800 mb-1">
                  FSLSM Learning Style Prediction
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Python</span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Scikit-learn</span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">NumPy / Pandas</span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 print:bg-blue-100 print:text-blue-700 px-2 py-0.5 rounded">Jupyter Notebook</span>
                </div>
                <ul className="list-disc list-outside ml-4 text-sm text-slate-600 dark:text-slate-300 print:text-slate-600 space-y-1">
                  <li>Applied supervised and unsupervised ML models to predict student learning preferences using the Felder-Silverman Learning Style Model.</li>
                  <li>Executed full pipeline from preprocessing through model evaluation across multiple classification algorithms.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="print-break-inside-avoid mt-2 mb-2">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white print:text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
              Certifications
            </h2>
            <ul className="text-sm text-slate-600 dark:text-slate-300 print:text-slate-600 flex flex-col gap-2">
              <li className="flex justify-between items-center bg-slate-50 dark:bg-neutral-800/50 print:bg-slate-50 p-3 rounded-lg border border-slate-100 dark:border-neutral-700 print:border-slate-100">
                <span className="font-medium">Salesforce Sales Operations Professional Certificate</span>
                <span className="text-slate-400 text-xs">Salesforce & Pathstream</span>
              </li>
              <li className="flex justify-between items-center bg-slate-50 dark:bg-neutral-800/50 print:bg-slate-50 p-3 rounded-lg border border-slate-100 dark:border-neutral-700 print:border-slate-100">
                <span className="font-medium">IBM Data Analytics Professional Certificate</span>
                <span className="text-slate-400 text-xs">IBM</span>
              </li>
            </ul>
          </section>

        </main>
      </div>
    </main>
  );
}
