let currentLang = 'en';

// Translations
const translations = {
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-about': '<span class="clear-brand">Clear</span>Mission',
        'nav-get-involved': 'Get Involved',
        'nav-team': '<span class="clear-brand">Clear</span>Team',
        'nav-programs': '<span class="clear-brand">Clear</span>Programs',
        'nav-roadmap': '<span class="clear-brand">Clear</span>Solution',
        'nav-officers': 'Become an Ambassador',
        'nav-advisors': 'Become an Advisor',

        // Hero Section
        'hero-title': 'Know your health.',
        'hero-tagline': 'Know your rights.',
        'hero-subtitle': 'ClearHealth Initiative empowers communities through health literacy education, helping people navigate healthcare, make informed decisions, and receive better health outcomes.',
        'hero-learn': 'Learn More',
        'hero-start': 'Get Involved',
        'cta-title': 'Ready to navigate the healthcare system with confidence?',

        // Stats
        'stat-struggle': 'adults struggle with health info',
        'stat-deaths': 'annual medical error deaths',
        'stat-cost': 'annual cost of low health literacy',
        'stat-misinformation': 'of health info online is inaccurate',

        // CLEAR Method
        'clear-method-title': 'The CLEAR Method',
        'clear-method-subtitle': 'Five steps to confident healthcare communication',
        'clear-c': '<strong>Communicate</strong> effectively',
        'clear-l': '<strong>Listen</strong> carefully',
        'clear-e': '<strong>Educate</strong> yourself',
        'clear-a': '<strong>Ask</strong> questions',
        'clear-r': '<strong>Repeat</strong> process',

        // About/Mission Page
        'title-about': 'About Us',
        'about-subtitle': 'Bridging the gap between complex medicine and everyday understanding',

        // Team Page
        'title-team': 'Meet the Team',
        'team-subtitle': 'The people behind <span class="clear-brand">Clear</span>Health Initiative',
        'team-join-title': 'Want to Join Our Team?',
        'team-join-desc': "We're looking for passionate individuals to help us grow.",
        'team-become-officer': 'Become an Ambassador',
        'team-become-advisor': 'Become an Advisor',
        'team-for-students': 'For High School Students',
        'team-for-professionals': 'For Professionals',
        'team-officer-desc': 'Lead initiatives, build skills, and make an impact in your community.',
        'team-advisor-desc': 'Mentor students and share your expertise in healthcare or law.',
        'learn-more': 'Learn More',

        // Programs Page
        'title-programs': '<span class="clear-brand">Clear</span>Programs',
        'programs-subtitle': 'Comprehensive programs empowering health literacy and advocacy',

        // Solution/Roadmap Page
        'title-roadmap': '<span class="clear-brand">Clear</span>Solution',
        'roadmap-subtitle': 'Building the Future of Health Literacy and Advocacy',
        'roadmap-future-title': 'Health Literacy and Advocacy',
        'roadmap-future-desc': "We are building a comprehensive learning platform with access to credible health literacy resources. Here's how our tools and content map to our mission:",
        'roadmap-tools-title': 'Tools & Mission Alignment',

        // Tools
        'tool-workshops': 'Health Literacy Workshops',
        'tool-workshops-desc': 'Empowers individuals to prepare for doctor visits and understand medical information',
        'tool-videos': 'Science Simplified Videos',
        'tool-videos-desc': 'Makes complex health topics accessible through clear communication',
        'tool-library': 'Credible Resource Library',
        'tool-library-desc': 'Curated links to health information sources (CDC, NIH, WHO)',
        'tool-case-study': 'Study Analysis',
        'tool-case-study-desc': 'In-depth examination of real healthcare scenarios to recognize warning signs and advocate for better care',

        // Why This Initiative is Unique
        'unique-title': 'Why This Initiative is Unique',
        'unique-1': 'Focuses on prevention, not reaction',
        'unique-2': 'Combines science literacy, communication, real-world cases, and leadership practice',
        'unique-3': 'Fully youth-led and scalable',
        'unique-4': 'Ethical and privacy-safe approach to patient education',
        'unique-5': 'Equips participants with practical skills, not just theoretical knowledge',

        // Upcoming Opportunities
        'upcoming-opportunities-title': 'Upcoming Opportunities',
        'upcoming-ambassador-title': 'Ambassador Applications Now Open!',
        'upcoming-ambassador-desc': 'Join our student leadership team and make a real impact in health literacy education. Open to high school students passionate about making healthcare accessible.',
        'apply-now': 'Apply Now',

        // Officers/Ambassadors Page
        'title-officers': 'Become an Ambassador',
        'officers-subtitle': 'Join our student leadership team',
        'officers-intro': 'Join our leadership team and make a difference. These positions are open to high school students passionate about health literacy. <strong>All applicants must be under 18 years of age.</strong>',

        // Advisors Page
        'title-advisors': 'Become an Advisor',
        'advisors-subtitle': 'Mentor the next generation of health advocates',
        'advisors-intro': 'We are seeking professionals from the medical and legal communities who are passionate about mentoring high school students and improving health literacy.',
        'advisor-opportunities': 'Advisor Opportunities',
        'advisor-medical': 'Medical Advisor',
        'advisor-medical-desc': 'Healthcare professionals (doctors, nurses, pharmacists, public health experts) who can review content for accuracy and mentor students',
        'advisor-legal': 'Legal Advisor',
        'advisor-legal-desc': 'Attorneys or legal professionals with expertise in healthcare law, patient rights, or nonprofit governance',
        'advisor-education': 'Education Advisor',
        'advisor-education-desc': 'Teachers, counselors, or educators experienced in health education or youth development',
        'important-info': 'Important Information',
        'info-unpaid': 'All advisor positions are voluntary and unpaid',
        'info-mentorship': 'Advisors work with high school students in a mentorship capacity',
        'info-consent': 'By emailing us, you consent to <span class="clear-brand">Clear</span>Health Initiative contacting you about advisor opportunities',
        'info-privacy': 'Your information will never be sold to third parties',

        // Footer
        'footer-about': 'About',
        'footer-mission': 'Empowering confident healthcare communication through education and advocacy.',
        'footer-privacy': 'Privacy Policy',
        'footer-terms': 'Terms of Service',
        'disclaimer': 'Disclaimer: This content is for educational purposes only and is not intended as medical, legal, or professional advice. Always consult a qualified healthcare provider for medical concerns and a licensed attorney for legal matters.',

        // Privacy Policy Modal
        'privacy-title': 'Privacy Policy',
        'privacy-effective': 'Effective Date:',
        'privacy-updated': 'Last Updated:',
        'privacy-date-july': 'July 2026',
        'privacy-who-title': '1. Who We Are',
        'privacy-who-text': '<span class="clear-brand">Clear</span>Health Initiative is a youth-led nonprofit dedicated to improving health literacy. We operate this website to provide educational resources about navigating healthcare systems.',
        'privacy-collect-title': '2. Information We Collect',
        'privacy-collect-browsing': '<strong>Browsing this website:</strong> We do not collect personal information from visitors simply browsing our site. No account registration is required, no cookies are placed on your device, and no analytics or tracking tools are used.',
        'privacy-collect-apps': '<strong>Ambassador Applications:</strong> If you apply to become an ambassador, you will be directed to a Google Form that collects personal information including your name, email, and other application details. This data is:',
        'privacy-collect-stored': 'Stored in Google Forms/Google Drive (governed by <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google\'s Privacy Policy</a>)',
        'privacy-collect-accessed': 'Accessed only by <span class="clear-brand">Clear</span>Health Initiative leadership for application review',
        'privacy-collect-never-sold': 'Never sold or shared with third parties',
        'privacy-third-title': '3. Third-Party Services',
        'privacy-third-intro': 'Our website uses the following third-party services:',
        'privacy-third-fonts': '<strong>Google Fonts:</strong> We use the Inter font family loaded from Google\'s servers. When you visit our site, your browser connects to Google to load these fonts, which may share your IP address with Google. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google\'s Privacy Policy</a> for details.',
        'privacy-third-forms': '<strong>Google Forms:</strong> Ambassador applications are submitted through Google Forms, a third-party service.',
        'privacy-logs-title': '4. Server Logs',
        'privacy-logs-text': 'Our web hosting provider may automatically collect standard server logs (IP address, browser type, pages visited, timestamps) for security and operational purposes. These logs are not used for tracking individual users and are retained according to our hosting provider\'s policies.',
        'privacy-children-title': '5. Children\'s Privacy',
        'privacy-children-text': 'While our programs serve high school students, this website does not knowingly collect personal information from anyone, including children under 13. Ambassador applications for minors require parental awareness as noted in the application process.',
        'privacy-rights-title': '6. Your Rights',
        'privacy-rights-text': 'Since we do not collect personal data through this website, there is no personal information to access, correct, or delete. If you have submitted an ambassador application through Google Forms and wish to request deletion of that data, please contact us.',
        'privacy-changes-title': '7. Changes to This Policy',
        'privacy-changes-text': 'We may update this privacy policy occasionally. Changes will be posted on this page with an updated "Last Updated" date.',
        'privacy-contact-title': '8. Contact Us',
        'privacy-contact-text': 'If you have questions about this Privacy Policy, contact us at:',

        // Terms of Service Modal
        'terms-title': 'Terms of Service',
        'terms-updated': 'Last Updated:',
        'terms-date-jan': 'January 2026',
        'terms-acceptance-title': '1. Acceptance of Terms',
        'terms-acceptance-text': 'By registering as a volunteer with <span class="clear-brand">Clear</span>Health Initiative, you agree to be bound by these Terms of Service and all applicable laws and regulations.',
        'terms-responsibilities-title': '2. Volunteer Responsibilities',
        'terms-responsibilities-intro': 'As a volunteer, you agree to:',
        'terms-resp-accurate': 'Provide accurate and truthful information',
        'terms-resp-professional': 'Conduct yourself professionally and respectfully',
        'terms-resp-confidential': 'Maintain confidentiality of sensitive information',
        'terms-resp-policies': 'Follow all organizational policies and guidelines',
        'terms-resp-tasks': 'Complete assigned tasks to the best of your ability',
        'terms-conduct-title': '3. Code of Conduct',
        'terms-conduct-intro': 'Volunteers must:',
        'terms-conduct-dignity': 'Treat all individuals with dignity and respect',
        'terms-conduct-discrimination': 'Refrain from discriminatory behavior',
        'terms-conduct-advice': 'Not provide medical or legal advice',
        'terms-conduct-report': 'Report any concerns to organization leadership',
        'terms-ip-title': '4. Intellectual Property',
        'terms-ip-text': 'All materials created during volunteer activities belong to <span class="clear-brand">Clear</span>Health Initiative unless otherwise agreed in writing.',
        'terms-liability-title': '5. Liability',
        'terms-liability-text': '<span class="clear-brand">Clear</span>Health Initiative is not liable for any injuries or damages incurred during volunteer activities. Volunteers participate at their own risk.',
        'terms-termination-title': '6. Termination',
        'terms-termination-text': 'Either party may terminate the volunteer relationship at any time. <span class="clear-brand">Clear</span>Health Initiative reserves the right to dismiss volunteers who violate these terms.',
        'terms-changes-title': '7. Changes to Terms',
        'terms-changes-text': 'We may update these terms periodically. Continued participation constitutes acceptance of any changes.',
        'terms-contact-title': '8. Contact',
        'terms-contact-text': 'For questions about these terms, contact us at clearhealthinitiative@gmail.com'
    },
    es: {
        // Navigation
        'nav-home': 'Inicio',
        'nav-about': '<span class="clear-brand">Clear</span>Misión',
        'nav-get-involved': 'Participa',
        'nav-team': '<span class="clear-brand">Clear</span>Equipo',
        'nav-programs': '<span class="clear-brand">Clear</span>Programas',
        'nav-roadmap': '<span class="clear-brand">Clear</span>Solución',
        'nav-officers': 'Ser Embajador',
        'nav-advisors': 'Ser Asesor',

        // Hero Section
        'hero-title': 'Conoce tu salud.',
        'hero-tagline': 'Conoce tus derechos.',
        'hero-subtitle': 'ClearHealth Initiative empodera a las comunidades a través de la educación en alfabetización en salud, ayudando a las personas a navegar el sistema de salud, tomar decisiones informadas y obtener mejores resultados de salud.',
        'hero-learn': 'Más Información',
        'hero-start': 'Participa',
        'cta-title': '¿Listo para navegar el sistema de salud con confianza?',

        // Stats
        'stat-struggle': 'adultos tienen dificultades con información de salud',
        'stat-deaths': 'muertes anuales por errores médicos',
        'stat-cost': 'costo anual de baja alfabetización en salud',
        'stat-misinformation': 'de la información de salud en línea es inexacta',

        // CLEAR Method
        'clear-method-title': 'El Método CLEAR',
        'clear-method-subtitle': 'Cinco pasos para una comunicación de salud segura',
        'clear-c': '<strong>Comunica</strong> efectivamente',
        'clear-l': '<strong>Escucha</strong> atentamente',
        'clear-e': '<strong>Edúcate</strong> a ti mismo',
        'clear-a': '<strong>Pregunta</strong> tus dudas',
        'clear-r': '<strong>Repite</strong> el proceso',

        // About/Mission Page
        'title-about': 'Sobre Nosotros',
        'about-subtitle': 'Cerrando la brecha entre la medicina compleja y la comprensión cotidiana',

        // Team Page
        'title-team': 'Conoce al Equipo',
        'team-subtitle': 'Las personas detrás de <span class="clear-brand">Clear</span>Health Initiative',
        'team-join-title': '¿Quieres Unirte a Nuestro Equipo?',
        'team-join-desc': 'Buscamos personas apasionadas para ayudarnos a crecer.',
        'team-become-officer': 'Ser Embajador',
        'team-become-advisor': 'Ser Asesor',
        'team-for-students': 'Para Estudiantes de Secundaria',
        'team-for-professionals': 'Para Profesionales',
        'team-officer-desc': 'Lidera iniciativas, desarrolla habilidades y genera un impacto en tu comunidad.',
        'team-advisor-desc': 'Guía a estudiantes y comparte tu experiencia en salud o derecho.',
        'learn-more': 'Más Información',

        // Programs Page
        'title-programs': '<span class="clear-brand">Clear</span>Programas',
        'programs-subtitle': 'Programas integrales que empoderan la alfabetización en salud y la defensa del paciente',

        // Solution/Roadmap Page
        'title-roadmap': '<span class="clear-brand">Clear</span>Solución',
        'roadmap-subtitle': 'Construyendo el Futuro de la Alfabetización en Salud y la Defensa del Paciente',
        'roadmap-future-title': 'Alfabetización en Salud y Defensa del Paciente',
        'roadmap-future-desc': 'Estamos construyendo una plataforma de aprendizaje integral con acceso a recursos confiables de alfabetización en salud. Así es como nuestras herramientas y contenido se alinean con nuestra misión:',
        'roadmap-tools-title': 'Herramientas y Alineación con la Misión',

        // Tools
        'tool-workshops': 'Talleres de Alfabetización en Salud',
        'tool-workshops-desc': 'Empodera a las personas para prepararse para visitas médicas y entender información médica',
        'tool-videos': 'Videos de Ciencia Simplificada',
        'tool-videos-desc': 'Hace que temas de salud complejos sean accesibles a través de comunicación clara',
        'tool-library': 'Biblioteca de Recursos Confiables',
        'tool-library-desc': 'Enlaces seleccionados a fuentes de información de salud (CDC, NIH, OMS)',
        'tool-case-study': 'Análisis de Estudios',
        'tool-case-study-desc': 'Examen profundo de escenarios de salud reales para reconocer señales de advertencia y abogar por mejor atención',

        // Why This Initiative is Unique
        'unique-title': 'Por Qué Esta Iniciativa es Única',
        'unique-1': 'Se enfoca en la prevención, no en la reacción',
        'unique-2': 'Combina alfabetización científica, comunicación, casos del mundo real y práctica de liderazgo',
        'unique-3': 'Completamente dirigida por jóvenes y escalable',
        'unique-4': 'Enfoque ético y seguro en privacidad para la educación del paciente',
        'unique-5': 'Equipa a los participantes con habilidades prácticas, no solo conocimiento teórico',

        // Upcoming Opportunities
        'upcoming-opportunities-title': 'Próximas Oportunidades',
        'upcoming-ambassador-title': '¡Aplicaciones de Embajadores Abiertas!',
        'upcoming-ambassador-desc': 'Únete a nuestro equipo de liderazgo estudiantil y genera un impacto real en la educación de alfabetización en salud. Abierto a estudiantes de secundaria apasionados por hacer la salud accesible.',
        'apply-now': 'Aplicar Ahora',

        // Officers/Ambassadors Page
        'title-officers': 'Ser Embajador',
        'officers-subtitle': 'Únete a nuestro equipo de liderazgo estudiantil',
        'officers-intro': 'Únete a nuestro equipo de liderazgo y marca la diferencia. Estos puestos están abiertos para estudiantes de secundaria apasionados por la alfabetización en salud. <strong>Todos los solicitantes deben ser menores de 18 años.</strong>',

        // Advisors Page
        'title-advisors': 'Ser Asesor',
        'advisors-subtitle': 'Guía a la próxima generación de defensores de la salud',
        'advisors-intro': 'Buscamos profesionales de las comunidades médica y legal apasionados por guiar a estudiantes de secundaria y mejorar la alfabetización en salud.',
        'advisor-opportunities': 'Oportunidades de Asesoría',
        'advisor-medical': 'Asesor Médico',
        'advisor-medical-desc': 'Profesionales de la salud (médicos, enfermeros, farmacéuticos, expertos en salud pública) que pueden revisar contenido y guiar a estudiantes',
        'advisor-legal': 'Asesor Legal',
        'advisor-legal-desc': 'Abogados o profesionales legales con experiencia en derecho de salud, derechos del paciente o gobernanza sin fines de lucro',
        'advisor-education': 'Asesor Educativo',
        'advisor-education-desc': 'Maestros, consejeros o educadores con experiencia en educación de salud o desarrollo juvenil',
        'important-info': 'Información Importante',
        'info-unpaid': 'Todos los puestos de asesor son voluntarios y no remunerados',
        'info-mentorship': 'Los asesores trabajan con estudiantes de secundaria en capacidad de mentoría',
        'info-consent': 'Al enviarnos un correo, usted consiente que <span class="clear-brand">Clear</span>Health Initiative lo contacte sobre oportunidades de asesoría',
        'info-privacy': 'Su información nunca será vendida a terceros',

        // Footer
        'footer-about': 'Acerca de',
        'footer-mission': 'Empoderando la comunicación de salud segura a través de la educación y la defensa del paciente.',
        'footer-privacy': 'Política de Privacidad',
        'footer-terms': 'Términos de Servicio',
        'disclaimer': 'Aviso: Este contenido es solo para fines educativos y no constituye asesoramiento médico, legal o profesional. Siempre consulte a un profesional de salud calificado para cuestiones médicas y a un abogado licenciado para asuntos legales.',

        // Privacy Policy Modal
        'privacy-title': 'Política de Privacidad',
        'privacy-effective': 'Fecha de Vigencia:',
        'privacy-updated': 'Última Actualización:',
        'privacy-date-july': 'Julio 2026',
        'privacy-who-title': '1. Quiénes Somos',
        'privacy-who-text': '<span class="clear-brand">Clear</span>Health Initiative es una organización sin fines de lucro dirigida por jóvenes dedicada a mejorar la alfabetización en salud. Operamos este sitio web para proporcionar recursos educativos sobre cómo navegar los sistemas de salud.',
        'privacy-collect-title': '2. Información que Recopilamos',
        'privacy-collect-browsing': '<strong>Navegación en este sitio web:</strong> No recopilamos información personal de los visitantes que simplemente navegan nuestro sitio. No se requiere registro de cuenta, no se colocan cookies en su dispositivo y no se utilizan herramientas de análisis o seguimiento.',
        'privacy-collect-apps': '<strong>Solicitudes de Embajadores:</strong> Si solicita ser embajador, será dirigido a un formulario de Google que recopila información personal incluyendo su nombre, correo electrónico y otros detalles de la solicitud. Estos datos son:',
        'privacy-collect-stored': 'Almacenados en Google Forms/Google Drive (regidos por la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de Privacidad de Google</a>)',
        'privacy-collect-accessed': 'Accedidos solo por el liderazgo de <span class="clear-brand">Clear</span>Health Initiative para revisión de solicitudes',
        'privacy-collect-never-sold': 'Nunca vendidos ni compartidos con terceros',
        'privacy-third-title': '3. Servicios de Terceros',
        'privacy-third-intro': 'Nuestro sitio web utiliza los siguientes servicios de terceros:',
        'privacy-third-fonts': '<strong>Google Fonts:</strong> Usamos la familia de fuentes Inter cargada desde los servidores de Google. Cuando visita nuestro sitio, su navegador se conecta a Google para cargar estas fuentes, lo que puede compartir su dirección IP con Google. Vea la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de Privacidad de Google</a> para más detalles.',
        'privacy-third-forms': '<strong>Google Forms:</strong> Las solicitudes de embajadores se envían a través de Google Forms, un servicio de terceros.',
        'privacy-logs-title': '4. Registros del Servidor',
        'privacy-logs-text': 'Nuestro proveedor de alojamiento web puede recopilar automáticamente registros estándar del servidor (dirección IP, tipo de navegador, páginas visitadas, marcas de tiempo) con fines de seguridad y operativos. Estos registros no se utilizan para rastrear usuarios individuales y se retienen según las políticas de nuestro proveedor de alojamiento.',
        'privacy-children-title': '5. Privacidad de los Niños',
        'privacy-children-text': 'Aunque nuestros programas sirven a estudiantes de secundaria, este sitio web no recopila intencionalmente información personal de nadie, incluidos los niños menores de 13 años. Las solicitudes de embajadores para menores requieren el conocimiento de los padres según se indica en el proceso de solicitud.',
        'privacy-rights-title': '6. Sus Derechos',
        'privacy-rights-text': 'Dado que no recopilamos datos personales a través de este sitio web, no hay información personal para acceder, corregir o eliminar. Si ha enviado una solicitud de embajador a través de Google Forms y desea solicitar la eliminación de esos datos, contáctenos.',
        'privacy-changes-title': '7. Cambios a Esta Política',
        'privacy-changes-text': 'Podemos actualizar esta política de privacidad ocasionalmente. Los cambios se publicarán en esta página con una fecha de "Última Actualización" actualizada.',
        'privacy-contact-title': '8. Contáctenos',
        'privacy-contact-text': 'Si tiene preguntas sobre esta Política de Privacidad, contáctenos en:',

        // Terms of Service Modal
        'terms-title': 'Términos de Servicio',
        'terms-updated': 'Última Actualización:',
        'terms-date-jan': 'Enero 2026',
        'terms-acceptance-title': '1. Aceptación de los Términos',
        'terms-acceptance-text': 'Al registrarse como voluntario en <span class="clear-brand">Clear</span>Health Initiative, usted acepta estar obligado por estos Términos de Servicio y todas las leyes y regulaciones aplicables.',
        'terms-responsibilities-title': '2. Responsabilidades del Voluntario',
        'terms-responsibilities-intro': 'Como voluntario, usted acepta:',
        'terms-resp-accurate': 'Proporcionar información precisa y veraz',
        'terms-resp-professional': 'Comportarse de manera profesional y respetuosa',
        'terms-resp-confidential': 'Mantener la confidencialidad de información sensible',
        'terms-resp-policies': 'Seguir todas las políticas y directrices de la organización',
        'terms-resp-tasks': 'Completar las tareas asignadas lo mejor posible',
        'terms-conduct-title': '3. Código de Conducta',
        'terms-conduct-intro': 'Los voluntarios deben:',
        'terms-conduct-dignity': 'Tratar a todas las personas con dignidad y respeto',
        'terms-conduct-discrimination': 'Abstenerse de comportamiento discriminatorio',
        'terms-conduct-advice': 'No proporcionar asesoramiento médico o legal',
        'terms-conduct-report': 'Reportar cualquier preocupación al liderazgo de la organización',
        'terms-ip-title': '4. Propiedad Intelectual',
        'terms-ip-text': 'Todos los materiales creados durante las actividades de voluntariado pertenecen a <span class="clear-brand">Clear</span>Health Initiative a menos que se acuerde lo contrario por escrito.',
        'terms-liability-title': '5. Responsabilidad',
        'terms-liability-text': '<span class="clear-brand">Clear</span>Health Initiative no es responsable de ninguna lesión o daño incurrido durante las actividades de voluntariado. Los voluntarios participan bajo su propio riesgo.',
        'terms-termination-title': '6. Terminación',
        'terms-termination-text': 'Cualquiera de las partes puede terminar la relación de voluntariado en cualquier momento. <span class="clear-brand">Clear</span>Health Initiative se reserva el derecho de despedir a los voluntarios que violen estos términos.',
        'terms-changes-title': '7. Cambios a los Términos',
        'terms-changes-text': 'Podemos actualizar estos términos periódicamente. La participación continua constituye la aceptación de cualquier cambio.',
        'terms-contact-title': '8. Contacto',
        'terms-contact-text': 'Para preguntas sobre estos términos, contáctenos en clearhealthinitiative@gmail.com'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    document.getElementById('lang-btn').textContent = currentLang === 'en' ? 'Español' : 'English';
    applyTranslations();
}

function applyTranslations() {
    const t = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            // Use innerHTML for keys that contain HTML tags
            if (t[key].includes('<')) {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });
}

function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo(0, 0);

    // Update URL hash without triggering scroll
    history.pushState(null, '', '#' + sectionId);
}

// Handle hash on page load and back/forward navigation
function handleHash() {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    }
}

window.addEventListener('hashchange', handleHash);
window.addEventListener('DOMContentLoaded', handleHash);


// Volunteer Form
function handleVolunteerSubmit(event) {
    event.preventDefault();
    const firstName = document.getElementById('volunteer-first-name').value;
    const lastName = document.getElementById('volunteer-last-name').value;
    alert('Thank you, ' + firstName + ' ' + lastName + '! Your registration has been submitted successfully. We\'ll contact you soon with next steps.');
    event.target.reset();
}

// Modal Functions
function showPrivacyPolicy() {
    document.getElementById('privacy-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function showTermsOfService() {
    document.getElementById('terms-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal on overlay click
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// Mobile Menu
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Event delegation for all interactive elements
    document.addEventListener('click', function(e) {
        const target = e.target.closest('[data-action]');
        if (!target) return;

        const action = target.dataset.action;
        const value = target.dataset.value;

        switch(action) {
            case 'showSection':
                e.preventDefault();
                showSection(value);
                break;
            case 'toggleLanguage':
                toggleLanguage();
                break;
            case 'toggleMobileMenu':
                toggleMobileMenu();
                break;
            case 'closeModal':
                closeModal(value);
                break;
            case 'openModal':
                e.preventDefault();
                e.stopPropagation();
                openModal(value);
                break;
        }
    });
});
