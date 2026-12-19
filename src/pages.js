// Shared navigation, SEO and editorial content for the production build.
export const SITE = 'https://type.jitcoder.in';
export const CONTACT_EMAIL = ''; // Set to a verified public JitCoder email before applying for ads.
const info = (slug,title,description,sections) => ({slug,title,description,sections,view:'info'});
const practice = (slug,title,description,view,mode,kind,duration,sections) => ({slug,title,description,view,mode,kind,duration,sections});
export const basePages = [
 {slug:'',title:'Free Typing Speed Test & Practice',description:'Measure your typing speed and accuracy with free English word and paragraph tests, from 15 seconds to 10 minutes.',view:'test',sections:[['How to take a typing test','Choose a duration, click the typing area and start typing. The timer starts on your first character. Correct mistakes with Backspace, then compare WPM, accuracy and errors when the test ends.']]},
 {slug:'lessons',title:'Free English Typing Lessons',description:'Learn the home row, top row, bottom row, common words, punctuation and numbers with guided typing drills.',view:'lesson'},
 {slug:'exam-practice',title:'Government Exam Typing Practice',description:'Prepare with original English SSC-style, Odisha recruitment-style and office data entry practice passages.',view:'exam'},
 {slug:'code-typing',title:'Programming Typing Practice',description:'Practise Python, C, Java, JavaScript and SQL code including punctuation, indentation and symbols.',view:'code'},
 {slug:'progress',title:'Typing Progress and WPM History',description:'Review your local practice history and speed trends.',view:'progress',noindex:true}
];
export const practicePages = [
 practice('1-minute-typing-test','1 Minute Typing Test','Take a free 60-second English word typing test and measure your speed and accuracy.','test','words','home',60,[
 ['How to use the 60-second test','Type the words in order until the timer expires. Keep your eyes on the passage and use Backspace to fix mistakes. Repeat with a short rest between attempts.'],
 ['Measure meaningful improvement','Compare tests of the same length and mode. Correct characters divided by five and then by elapsed minutes gives WPM. Accuracy reflects all insertion attempts, including mistakes that you later correct.']]),
 practice('5-minute-typing-test','5 Minute Typing Test','Build typing endurance with a five-minute English passage and live WPM and accuracy measurements.','test','paragraph','home',300,[
 ['Develop endurance','A five-minute session challenges your rhythm and concentration more than a short sprint. Begin at a pace that feels easy and aim to keep your error rate low throughout.'],
 ['Review the full session','Use the speed chart to look for slowdowns, and review missed keys. Try the same duration on another day to compare results. The passage can repeat during longer sessions.']]),
 practice('english-paragraph-typing','English Paragraph Typing Practice','Improve English typing with original paragraphs, capitals, spaces and punctuation.','test','paragraph','home',60,[
 ['Practise realistic sentences','Paragraph mode introduces natural sentence patterns, punctuation and uppercase characters. Read a little ahead while keeping your hands relaxed.'],
 ['A daily routine','Complete a short paragraph accurately, identify your most difficult punctuation, then repeat with a longer time limit. Focus on correct spelling and spacing rather than racing through every word.']]),
 practice('beginner-typing-practice','Typing Practice for Beginners','Start learning touch typing with home-row exercises, a keyboard guide and feedback.','lesson','lesson','home',60,[
 ['Find the home row','Place your left fingers on A, S, D and F and your right fingers on J, K, L and semicolon. Use the raised marks on F and J to return your fingers to position.'],
 ['Progress one row at a time','Start with the Home row lesson, move to Top row and Bottom row, and then practise common words. Use short sessions and prioritize accuracy before increasing speed.']]),
 practice('ssc-typing-practice','SSC English Typing Practice','Practise formal English passages inspired by recruitment typing tasks with a configurable timer.','exam','exam','ssc',600,[
 ['Practise formal English prose','Type the original administrative passage, paying attention to capital letters, spaces and punctuation. Review errors after each attempt and gradually increase the time limit.'],
 ['Check the official notification','SSC posts and recruitment cycles can use different skill-test rules. This independent tool uses its own scoring convention and is not an official SSC test, qualifying certificate or prediction of exam results.']]),
 practice('odisha-typing-practice','Odisha Government Typing Practice','Practise English administrative passages suitable for general Odisha recruitment typing preparation.','exam','exam','odisha',600,[
 ['Build familiarity with office language','Practise complete sentences about public administration and rural development. Maintain an even pace while typing proper names and formal vocabulary.'],
 ['Prepare for your specific recruitment','Check the current official notice for the post you are applying for, including its language, duration and scoring requirements. This page is English practice only and does not recreate an official exam.']]),
 practice('data-entry-typing-practice','Office Data Entry Typing Practice','Improve precision with office correspondence, dates, reference numbers and digits.','exam','exam','office',300,[
 ['Type numbers carefully','Administrative typing often includes dates, amounts, reference numbers and times. Check each digit and its position before moving to the next item.'],
 ['Review numeric errors','Review the keys you missed and use the Numbers and symbols lesson for targeted practice. This exercise is text-entry practice and is not a spreadsheet or numeric keypad certification.']]),
 practice('python-typing-practice','Python Code Typing Practice','Type a short Python program with indentation, brackets, colons and function names.','code','code','Python',120,[
 ['Build coding keyboard confidence','Copy the example exactly, including indentation, line breaks, brackets and colons. Use Tab for four spaces in code mode. The session ends when you finish the snippet or the timer expires.'],
 ['Focus on syntax and precision','Practise the characters you find hardest, then try another language from the code typing section. This exercise measures transcription, not programming knowledge, and does not execute your code.']])
];
export const infoPages = [
 info('about','About Us','Learn about JitType, an independent JitCoder project for accessible typing practice.',[
 ['Our purpose','JitType is a JitCoder project created to help students, job seekers, office workers and programmers develop confident keyboard skills. The core typing exercises are free and do not require an account.'],
 ['What you can practise','Train with English words and paragraphs, six keyboard lessons, recruitment-style passages, office data entry and code samples. Use live feedback and local progress history to identify areas for improvement.'],
 ['Independent practice','Our examples are original practice material. JitType is not associated with SSC, Odisha recruitment authorities, or any other government examination body. Always consult the official notification for exam requirements.'],
 ['Help us improve','We welcome feedback on accessibility, practice content, errors and feature ideas. Visit Contact Us to find the current way to reach JitCoder.']]),
 info('contact','Contact Us','Get in touch with JitCoder about JitType feedback, corrections or privacy questions.',[
 ['How to reach us',CONTACT_EMAIL?'Email '+CONTACT_EMAIL+' for JitType questions.':'JitType is part of JitCoder. Visit the main JitCoder website for current contact information.'],
 ['What to include','For a bug report, provide the page URL, browser, device type and a short description of what happened. For content corrections, identify the lesson or practice passage.'],
 ['Privacy requests','You can use the same contact channel for questions about analytics and privacy. Do not send passwords, sensitive personal information or private typing content.']]),
 info('privacy-policy','Privacy Policy','Understand how JitType uses local browser storage, optional analytics and hosting services.',[
 ['Scope','This policy describes the JitType website at type.jitcoder.in. JitType is a JitCoder project. The core practice tools do not require registration.'],
 ['Typing data and local storage','Your practice results, error counts, missed-key summaries, theme and analytics preference are stored in your browser when available. Your typed passage is processed in the browser and is not deliberately sent to our analytics provider. You may export results from Progress or clear the site data in your browser to remove the local history and preferences.'],
 ['Hosting and technical data','Cloudflare hosts and delivers our website. Requests may involve IP addresses, browser information and technical logs processed by Cloudflare for delivery, security and operation. See Cloudflare’s privacy policy for its practices.'],
 ['Optional Google Analytics','If you allow analytics, we load Google Analytics 4 to understand visits and website usage. Google may process device and browser information, page URLs, approximate location, identifiers and interaction data using cookies or similar technologies. We do not intentionally send typing content or contact details to Analytics. Advertising personalization signals are disabled in our implementation.'],
 ['Your choices','Analytics is off until you choose Allow analytics. You can change your choice with Analytics settings in the footer. If you decline or withdraw, the site stops loading Analytics on subsequent page loads. Your ability to practise does not depend on consent. You can also manage site cookies and local storage through your browser.'],
 ['Advertising and external websites','This release does not serve ads. Before enabling advertising, we will update this policy to describe the advertising services and controls used. Links to other websites are subject to their own privacy policies.'],
 ['Questions and updates','For privacy questions use Contact Us. We will update this notice if the way the website collects or uses information changes.']]),
 info('terms','Terms and Conditions','Read the terms for using JitType’s free typing practice tools.',[
 ['Using JitType','You may use the website for lawful personal, educational and training purposes. Do not interfere with the service, distribute malicious code or attempt unauthorized access.'],
 ['Practice results','Typing speed and accuracy are estimates based on the tool’s scoring convention. Official recruitment tests may calculate results differently. JitType does not guarantee eligibility, certification, selection or employment.'],
 ['Availability and local results','The website is provided for practice as available. We may change exercises or features. Results are stored locally and can be lost when your browser data is cleared or unavailable; export your progress if you need a backup.'],
 ['Content and third-party services','JitType’s original practice content is provided for use on this website. Third-party services and external websites have their own terms. Respect applicable intellectual property rights.'],
 ['Liability and consumer rights','To the extent permitted by applicable law, JitType is not responsible for losses resulting from reliance on practice scores or interruption of the service. These terms do not limit rights that cannot lawfully be excluded.'],
 ['Updates and contact','We may revise these terms when features or policies change. For questions, visit Contact Us.']])
];
export const allPages = [...basePages,...practicePages,...infoPages];
export const pagePath = slug => '/' + (slug ? slug+'/' : '');
export const currentPage = pathname => allPages.find(p=>pagePath(p.slug)===('/'+pathname.replace(/^\/+|\/+$/g,'')+'/').replace(/^\/\/$/,'/'));
