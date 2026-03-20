/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Moon,
  Shield, 
  UserCheck, 
  FileText, 
  CreditCard, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ChevronRight, 
  Calculator, 
  Search,
  Menu,
  X,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Upload,
  User,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  { 
    id: 1, 
    title: 'Character Certificate', 
    titleUrdu: 'کریکٹر سرٹیفکیٹ', 
    category: 'Police', 
    icon: <UserCheck className="w-6 h-6" />,
    description: 'A Police Character Certificate is an official document issued by the police to verify that an individual has no criminal record.',
    descriptionUrdu: 'پولیس کریکٹر سرٹیفکیٹ ایک سرکاری دستاویز ہے جو پولیس کی طرف سے جاری کی جاتی ہے تاکہ اس بات کی تصدیق کی جا سکے کہ کسی فرد کا کوئی مجرمانہ ریکارڈ نہیں ہے۔',
    benefits: 'It is often required for job applications, visa processing, immigration, and higher education abroad. It proves your good standing in society.',
    benefitsUrdu: 'یہ اکثر ملازمت کی درخواستوں، ویزا پروسیسنگ، امیگریشن، اور بیرون ملک اعلیٰ تعلیم کے لیے درکار ہوتا ہے۔ یہ معاشرے میں آپ کے اچھے کردار کو ثابت کرتا ہے۔',
    fee: 'Rs. 1000 + Service Charges',
    feeUrdu: '1000 روپے + سروس چارجز',
    requirements: [
      'Original CNIC & Copy',
      'Passport Copy (for international use)',
      'Recent Passport Size Photograph',
      'Affidavit (if applicable)',
      'Proof of Residence'
    ],
    requirementsUrdu: [
      'اصل شناختی کارڈ اور کاپی',
      'پاسپورٹ کی کاپی (بین الاقوامی استعمال کے لیے)',
      'حالیہ پاسپورٹ سائز تصویر',
      'بیان حلفی (اگر ضروری ہو)',
      'رہائش کا ثبوت'
    ]
  },
  { 
    id: 2, 
    title: 'Police Verification', 
    titleUrdu: 'پولیس ویریفیکیشن', 
    category: 'Police', 
    icon: <Shield className="w-6 h-6" />,
    description: 'Police Verification is a process where the police department verifies the identity and background of an individual, typically for employment, tenant verification, or security clearance.',
    descriptionUrdu: 'پولیس ویریفیکیشن ایک ایسا عمل ہے جس میں محکمہ پولیس کسی فرد کی شناخت اور پس منظر کی تصدیق کرتا ہے، جو عام طور پر ملازمت، کرایہ دار کی تصدیق، یا سیکیورٹی کلیئرنس کے لیے کیا جاتا ہے۔',
    benefits: 'It ensures safety and security by confirming that the person has no criminal background. It is essential for employers and landlords to verify the credibility of individuals.',
    benefitsUrdu: 'یہ اس بات کی تصدیق کر کے تحفظ اور سلامتی کو یقینی بناتا ہے کہ اس شخص کا کوئی مجرمانہ پس منظر نہیں ہے۔ یہ آجروں اور مکان مالکان کے لیے افراد کی ساکھ کی تصدیق کے لیے ضروری ہے۔',
    fee: 'Rs. 500 + Service Charges',
    feeUrdu: '500 روپے + سروس چارجز',
    requirements: [
      'Original CNIC & Copy',
      'Recent Passport Size Photograph',
      'Proof of Residence',
      'Employer/Landlord Details (if applicable)'
    ],
    requirementsUrdu: [
      'اصل شناختی کارڈ اور کاپی',
      'حالیہ پاسپورٹ سائز تصویر',
      'رہائش کا ثبوت',
      'آجر یا مکان مالک کی تفصیلات (اگر ضروری ہو)'
    ]
  },
  { 
    id: 3, 
    title: 'Driving License', 
    titleUrdu: 'ڈرائیونگ لائسنس', 
    category: 'Transport', 
    icon: <CreditCard className="w-6 h-6" />,
    description: 'Apply for a new driving license, renew your existing one, or get a duplicate if lost. We handle the complete process through the Traffic Police department.',
    descriptionUrdu: 'نئے ڈرائیونگ لائسنس کے لیے درخواست دیں، اپنے موجودہ لائسنس کی تجدید کریں، یا گم ہونے کی صورت میں ڈپلیکیٹ حاصل کریں۔ ہم ٹریفک پولیس ڈیپارٹمنٹ کے ذریعے مکمل عمل کو سنبھالتے ہیں۔',
    benefits: 'A valid driving license is mandatory for operating vehicles legally and ensures you have passed the necessary safety tests.',
    benefitsUrdu: 'قانونی طور پر گاڑیاں چلانے کے لیے ایک درست ڈرائیونگ لائسنس لازمی ہے اور یہ اس بات کو یقینی بناتا ہے کہ آپ نے ضروری حفاظتی ٹیسٹ پاس کر لیے ہیں۔',
    fee: 'Rs. 1500 + Service Charges',
    feeUrdu: '1500 روپے + سروس چارجز',
    requirements: ['Original CNIC', 'Medical Fitness Certificate', 'Passport Size Photographs', 'Learner Permit'],
    requirementsUrdu: ['اصل شناختی کارڈ', 'میڈیکل فٹنس سرٹیفکیٹ', 'پاسپورٹ سائز تصاویر', 'لرنر پرمٹ']
  },
  { 
    id: 4, 
    title: 'Land Records (PLRA)', 
    titleUrdu: 'پنجاب لینڈ ریکارڈ', 
    category: 'Land', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Access computerized land records through the Punjab Land Records Authority (PLRA). We assist in getting Fard, mutations, and transfers.',
    descriptionUrdu: 'پنجاب لینڈ ریکارڈ اتھارٹی (PLRA) کے ذریعے کمپیوٹرائزڈ لینڈ ریکارڈ تک رسائی حاصل کریں۔ ہم فرد، انتقال اور منتقلی حاصل کرنے میں مدد کرتے ہیں۔',
    benefits: 'Computerized records provide transparency and security for your property ownership, making it easier to buy, sell, or verify land.',
    benefitsUrdu: 'کمپیوٹرائزڈ ریکارڈ آپ کی جائیداد کی ملکیت کے لیے شفافیت اور تحفظ فراہم کرتے ہیں، جس سے زمین کی خرید و فروخت یا تصدیق آسان ہو جاتی ہے۔',
    fee: 'Rs. 1000 + Service Charges',
    feeUrdu: '1000 روپے + سروس چارجز',
    requirements: ['Original CNIC', 'Property Details (Khewat/Khatooni)', 'Presence of Owner'],
    requirementsUrdu: ['اصل شناختی کارڈ', 'جائیداد کی تفصیلات (کھیوٹ/کھتونی)', 'مالک کی موجودگی']
  },
  { 
    id: 5, 
    title: 'AIOU Services', 
    titleUrdu: 'علامہ اقبال اوپن یونیورسٹی', 
    category: 'Education', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Complete assistance for Allama Iqbal Open University (AIOU) students including admissions, assignments, and degree tracking.',
    descriptionUrdu: 'علامہ اقبال اوپن یونیورسٹی (AIOU) کے طلباء کے لیے مکمل مدد بشمول داخلہ، اسائنمنٹس، اور ڈگری ٹریکنگ۔',
    benefits: 'Avoid technical hurdles and ensure your academic records are processed correctly and on time.',
    benefitsUrdu: 'تکنیکی رکاوٹوں سے بچیں اور اس بات کو یقینی بنائیں کہ آپ کے تعلیمی ریکارڈ پر صحیح اور بروقت کارروائی کی گئی ہے۔',
    fee: 'Rs. 500 + Service Charges',
    feeUrdu: '500 روپے + سروس چارجز',
    requirements: ['Previous Academic Records', 'CNIC/B-Form', 'Photographs'],
    requirementsUrdu: ['پچھلے تعلیمی ریکارڈ', 'شناختی کارڈ/بی فارم', 'تصاویر']
  },  { 
    id: 6, 
    title: 'CNIC Renewal (Normal)', 
    titleUrdu: 'شناختی کارڈ کی تجدید (نارمل)', 
    category: 'NADRA', 
    icon: <UserCheck className="w-6 h-6" />,
    description: 'Renew your expired or soon-to-expire CNIC through our hassle-free service. We handle the documentation and processing for you.',
    descriptionUrdu: 'اپنے زائد المیعاد یا جلد ختم ہونے والے شناختی کارڈ کی تجدید ہمارے پریشانی سے پاک سروس کے ذریعے کروائیں۔ ہم آپ کے لیے دستاویزات اور پروسیسنگ سنبھالتے ہیں۔',
    benefits: 'Avoid legal issues and ensure your identity document is up to date for all official purposes including banking and travel.',
    benefitsUrdu: 'قانونی مسائل سے بچیں اور اس بات کو یقینی بنائیں کہ آپ کی شناختی دستاویز بینکنگ اور سفر سمیت تمام سرکاری مقاصد کے لیے اپ ٹو ڈیٹ ہے۔',
    fee: 'Rs. 1500 (Includes NADRA Fee)',
    feeUrdu: '1500 روپے (نادرہ فیس شامل ہے)',
    requirements: ['Expired CNIC', 'Copy of Guardian CNIC', 'Mobile Number'],
    requirementsUrdu: ['زائد المیعاد شناختی کارڈ', 'سرپرست کے شناختی کارڈ کی کاپی', 'موبائل نمبر']
  },
  { 
    id: 15, 
    title: 'Duplicate CNIC (Normal)', 
    titleUrdu: 'ڈپلیکیٹ شناختی کارڈ (نارمل)', 
    category: 'NADRA', 
    icon: <UserCheck className="w-6 h-6" />,
    description: 'Apply for a duplicate CNIC if your original card is lost, stolen, or damaged. We assist in the complete application process.',
    descriptionUrdu: 'اگر آپ کا اصل کارڈ گم، چوری یا خراب ہو گیا ہے تو ڈپلیکیٹ شناختی کارڈ کے لیے درخواست دیں۔ ہم مکمل درخواست کے عمل میں مدد کرتے ہیں۔',
    benefits: 'Quickly regain your primary identity document to continue accessing essential services without interruption.',
    benefitsUrdu: 'بغیر کسی رکاوٹ کے ضروری خدمات تک رسائی جاری رکھنے کے لیے اپنی بنیادی شناختی دستاویز فوری طور پر دوبارہ حاصل کریں۔',
    fee: 'Rs. 1500 (Includes NADRA Fee)',
    feeUrdu: '1500 روپے (نادرہ فیس شامل ہے)',
    requirements: ['CNIC Number', 'Copy of Lost CNIC (if available)', 'Mobile Number'],
    requirementsUrdu: ['شناختی کارڈ نمبر', 'گمشدہ شناختی کارڈ کی کاپی (اگر دستیاب ہو)', 'موبائل نمبر']
  },
  { 
    id: 16, 
    title: 'NADRA Form (Normal)', 
    titleUrdu: 'نادرہ فارم (نارمل)', 
    category: 'NADRA', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Professional assistance in filling and processing NADRA registration forms for various identity documents.',
    descriptionUrdu: 'مختلف شناختی دستاویزات کے لیے نادرہ رجسٹریشن فارم بھرنے اور پروسیس کرنے میں پیشہ ورانہ مدد۔',
    benefits: 'Ensure your forms are filled correctly to avoid rejections and multiple visits to NADRA offices.',
    benefitsUrdu: 'اس بات کو یقینی بنائیں کہ آپ کے فارم صحیح طریقے سے بھرے گئے ہیں تاکہ نادرہ دفاتر کے بار بار چکر لگانے اور مسترد ہونے سے بچا جا سکے۔',
    fee: 'Rs. 800 (Includes NADRA Fee)',
    feeUrdu: '800 روپے (نادرہ فیس شامل ہے)',
    requirements: ['Personal Details', 'Guardian Details', 'Supporting Documents'],
    requirementsUrdu: ['ذاتی تفصیلات', 'سرپرست کی تفصیلات', 'معاون دستاویزات']
  },
  { 
    id: 17, 
    title: 'Biometric Verification (Normal)', 
    titleUrdu: 'بائیو میٹرک تصدیق (نارمل)', 
    category: 'NADRA', 
    icon: <Shield className="w-6 h-6" />,
    description: 'Secure biometric verification service for various legal, banking, and administrative requirements.',
    descriptionUrdu: 'مختلف قانونی، بینکنگ اور انتظامی تقاضوں کے لیے محفوظ بائیو میٹرک تصدیق کی خدمت۔',
    benefits: 'Essential for SIM activation, property transfers, and bank account verification. Fast and reliable.',
    benefitsUrdu: 'سم ایکٹیویشن، پراپرٹی ٹرانسفر، اور بینک اکاؤنٹ کی تصدیق کے لیے ضروری ہے۔ تیز اور قابل اعتماد۔',
    fee: 'Rs. 600 (Includes NADRA Fee)',
    feeUrdu: '600 روپے (نادرہ فیس شامل ہے)',
    requirements: ['Original CNIC', 'Physical Presence', 'Mobile Number'],
    requirementsUrdu: ['اصل شناختی کارڈ', 'جسمانی موجودگی', 'موبائل نمبر']
  },
  { 
    id: 18, 
    title: 'Life Proof (Normal)', 
    titleUrdu: 'لائف پروف (نارمل)', 
    category: 'NADRA', 
    icon: <UserCheck className="w-6 h-6" />,
    description: 'Verification of life status, primarily required for pensioners to continue receiving their monthly benefits.',
    descriptionUrdu: 'زندگی کی حیثیت کی تصدیق، بنیادی طور پر پنشنرز کے لیے اپنے ماہانہ فوائد حاصل کرنا جاری رکھنے کے لیے درکار ہے۔',
    benefits: 'Ensures uninterrupted pension payments and social security benefits by providing official proof of life.',
    benefitsUrdu: 'زندگی کا سرکاری ثبوت فراہم کر کے پنشن کی بلا تعطل ادائیگیوں اور سوشل سیکیورٹی کے فوائد کو یقینی بناتا ہے۔',
    fee: 'Rs. 500 (Includes NADRA Fee)',
    feeUrdu: '500 روپے (نادرہ فیس شامل ہے)',
    requirements: ['Original CNIC', 'Biometric Verification', 'Pension Details'],
    requirementsUrdu: ['اصل شناختی کارڈ', 'بائیو میٹرک تصدیق', 'پنشن کی تفصیلات']
  },
  { 
    id: 19, 
    title: 'Family Registration Certificate (FRC)', 
    titleUrdu: 'فیملی رجسٹریشن سرٹیفکیٹ (FRC)', 
    category: 'NADRA', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Get your Family Registration Certificate (FRC) which lists all your family members as registered with NADRA.',
    descriptionUrdu: 'اپنا فیملی رجسٹریشن سرٹیفکیٹ (FRC) حاصل کریں جس میں آپ کے خاندان کے تمام افراد کی فہرست دی گئی ہے جیسا کہ نادرہ کے پاس رجسٹرڈ ہے۔',
    benefits: 'Required for visa processing, property matters, and legal documentation involving family relationships.',
    benefitsUrdu: 'ویزا پروسیسنگ، جائیداد کے معاملات، اور خاندانی تعلقات سے متعلق قانونی دستاویزات کے لیے درکار ہے۔',
    fee: 'Rs. 1000 (Includes NADRA Fee)',
    feeUrdu: '1000 روپے (نادرہ فیس شامل ہے)',
    requirements: ['CNIC of all family members', 'Birth Certificates (if applicable)', 'Marriage Certificate (for spouse)'],
    requirementsUrdu: ['خاندان کے تمام افراد کے شناختی کارڈ', 'پیدائشی سرٹیفکیٹ (اگر ضروری ہو)', 'نکاح نامہ (شریک حیات کے لیے)']
  },
  { 
    id: 20, 
    title: 'Child Registration Certificate (CRC)', 
    titleUrdu: 'چائلڈ رجسٹریشن سرٹیفکیٹ (B-Form)', 
    category: 'NADRA', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Apply for a Child Registration Certificate (also known as B-Form) for children under the age of 18.',
    descriptionUrdu: '18 سال سے کم عمر بچوں کے لیے چائلڈ رجسٹریشن سرٹیفکیٹ (جسے بی فارم بھی کہا جاتا ہے) کے لیے درخواست دیں۔',
    benefits: 'Essential for school admissions, opening bank accounts for minors, and getting passports for children.',
    benefitsUrdu: 'سکول میں داخلے، نابالغوں کے لیے بینک اکاؤنٹ کھولنے اور بچوں کے لیے پاسپورٹ حاصل کرنے کے لیے ضروری ہے۔',
    fee: 'Rs. 800 (Includes NADRA Fee)',
    feeUrdu: '800 روپے (نادرہ فیس شامل ہے)',
    requirements: ['Birth Certificate from Union Council', 'CNIC of Parents', 'Presence of Child (if required)'],
    requirementsUrdu: ['یونین کونسل سے پیدائشی سرٹیفکیٹ', 'والدین کے شناختی کارڈ', 'بچے کی موجودگی (اگر ضروری ہو)']
  },
  { 
    id: 7, 
    title: 'Income Tax Return', 
    titleUrdu: 'انکم ٹیکس ریٹرن', 
    category: 'Tax', 
    icon: <CreditCard className="w-6 h-6" />,
    description: 'File your annual income tax returns and become an active filer with FBR. We handle the complete documentation and submission.',
    descriptionUrdu: 'اپنا سالانہ انکم ٹیکس ریٹرن فائل کریں اور FBR کے ساتھ ایک فعال فائلر بنیں۔ ہم مکمل دستاویزات اور جمع کروانے کا عمل سنبھالتے ہیں۔',
    benefits: 'Being a filer reduces your tax liability on various transactions and is essential for financial compliance.',
    benefitsUrdu: 'فائلر بننے سے مختلف لین دین پر آپ کی ٹیکس کی ذمہ داری کم ہو جاتی ہے اور یہ مالیاتی تعمیل کے لیے ضروری ہے۔',
    fee: 'Rs. 2000 + Service Charges',
    feeUrdu: '2000 روپے + سروس چارجز',
    requirements: ['CNIC', 'Bank Statement', 'Salary Slip/Business Details', 'Utility Bills'],
    requirementsUrdu: ['شناختی کارڈ', 'بینک سٹیٹمنٹ', 'تنخواہ کی سلپ/کاروباری تفصیلات', 'یوٹیلٹی بلز']
  },
  { 
    id: 8, 
    title: 'Utility Bills', 
    titleUrdu: 'یوٹیلٹی بلز', 
    category: 'Payments', 
    icon: <CreditCard className="w-6 h-6" />,
    description: 'Pay your electricity, gas, water, and telephone bills instantly through our secure payment system.',
    descriptionUrdu: 'ہمارے محفوظ ادائیگی کے نظام کے ذریعے اپنے بجلی، گیس، پانی اور ٹیلی فون کے بل فوری ادا کریں۔',
    benefits: 'Save time and avoid long queues at banks. Get instant confirmation of your bill payments.',
    benefitsUrdu: 'وقت بچائیں اور بینکوں میں لمبی قطاروں سے بچیں۔ اپنے بل کی ادائیگیوں کی فوری تصدیق حاصل کریں۔',
    fee: 'Rs. 50 Service Charges',
    feeUrdu: '50 روپے سروس چارجز',
    requirements: ['Utility Bill Copy', 'Payment Amount'],
    requirementsUrdu: ['یوٹیلٹی بل کی کاپی', 'ادائیگی کی رقم']
  },
  { 
    id: 9, 
    title: 'Birth/Death Certificate', 
    titleUrdu: 'برتھ/ڈیتھ سرٹیفکیٹ', 
    category: 'Identity', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Assistance in obtaining computerized birth or death certificates from the Union Council or NADRA.',
    descriptionUrdu: 'یونین کونسل یا نادرہ سے کمپیوٹرائزڈ پیدائش یا موت کے سرٹیفکیٹ حاصل کرنے میں مدد۔',
    benefits: 'Essential legal documents for identity, inheritance, and various administrative procedures.',
    benefitsUrdu: 'شناخت، وراثت، اور مختلف انتظامی طریقہ کار کے لیے ضروری قانونی دستاویزات۔',
    fee: 'Rs. 800 + Service Charges',
    feeUrdu: '800 روپے + سروس چارجز',
    requirements: ['Hospital Certificate', 'CNIC of Parents/Deceased', 'Union Council Form'],
    requirementsUrdu: ['ہسپتال کا سرٹیفکیٹ', 'والدین/متوفی کا شناختی کارڈ', 'یونین کونسل فارم']
  },
  { 
    id: 10, 
    title: 'Domicile Certificate', 
    titleUrdu: 'ڈومیسائل سرٹیفکیٹ', 
    category: 'Identity', 
    icon: <FileText className="w-6 h-6" />,
    description: 'Apply for a Domicile Certificate to prove your permanent residence in a specific district.',
    descriptionUrdu: 'کسی مخصوص ضلع میں اپنی مستقل رہائش ثابت کرنے کے لیے ڈومیسائل سرٹیفکیٹ کے لیے درخواست دیں۔',
    benefits: 'Mandatory for government job applications and admissions to public educational institutions.',
    benefitsUrdu: 'سرکاری ملازمت کی درخواستوں اور سرکاری تعلیمی اداروں میں داخلے کے لیے لازمی ہے۔',
    fee: 'Rs. 1200 + Service Charges',
    feeUrdu: '1200 روپے + سروس چارجز',
    requirements: ['Original CNIC', 'Photographs', 'Proof of Residence', 'Educational Documents'],
    requirementsUrdu: ['اصل شناختی کارڈ', 'تصاویر', 'رہائش کا ثبوت', 'تعلیمی دستاویزات']
  },
  { 
    id: 11, 
    title: 'Vehicle Registration', 
    titleUrdu: 'وہیکل رجسٹریشن', 
    category: 'Transport', 
    icon: <CreditCard className="w-6 h-6" />,
    description: 'Complete assistance for new vehicle registration, transfer of ownership, and token tax payment.',
    descriptionUrdu: 'نئی گاڑی کی رجسٹریشن، ملکیت کی منتقلی، اور ٹوکن ٹیکس کی ادائیگی کے لیے مکمل مدد۔',
    benefits: 'Ensure your vehicle is legally registered in your name to avoid legal issues and facilitate future resale.',
    benefitsUrdu: 'اس بات کو یقینی بنائیں کہ آپ کی گاڑی قانونی طور پر آپ کے نام پر رجسٹرڈ ہے تاکہ قانونی مسائل سے بچا جا سکے اور مستقبل میں دوبارہ فروخت میں آسانی ہو۔',
    fee: 'Rs. 1500 + Service Charges',
    feeUrdu: '1500 روپے + سروس چارجز',
    requirements: ['Original CNIC', 'Vehicle Invoice/Book', 'Transfer Letter (if applicable)'],
    requirementsUrdu: ['اصل شناختی کارڈ', 'گاڑی کی رسید/کتاب', 'ٹرانسفر لیٹر (اگر ضروری ہو)']
  },
  { 
    id: 12, 
    title: 'Railway Tickets', 
    titleUrdu: 'ریلوے ٹکٹ', 
    category: 'Transport', 
    icon: <Clock className="w-6 h-6" />,
    description: 'Book your Pakistan Railways tickets for any destination across the country with ease.',
    descriptionUrdu: 'ملک بھر میں کسی بھی منزل کے لیے اپنی پاکستان ریلویز کی ٹکٹیں آسانی کے ساتھ بک کریں۔',
    benefits: 'Secure your travel plans in advance and avoid the hassle of visiting railway stations for booking.',
    benefitsUrdu: 'اپنے سفری منصوبوں کو پہلے سے محفوظ بنائیں اور بکنگ کے لیے ریلوے اسٹیشنوں پر جانے کی پریشانی سے بچیں۔',
    fee: 'Rs. 100 Service Charges',
    feeUrdu: '100 روپے سروس چارجز',
    requirements: ['CNIC Number', 'Travel Date', 'Destination', 'Class Preference'],
    requirementsUrdu: ['شناختی کارڈ نمبر', 'سفر کی تاریخ', 'منزل', 'کلاس کی ترجیح']
  },  { 
    id: 13, 
    title: 'Certificate of Learning', 
    titleUrdu: 'لرننگ سرٹیفکیٹ', 
    category: 'Transport', 
    icon: <CreditCard className="w-6 h-6" />, 
    description: 'A Certificate of Learning (Learner\'s Permit) is a legal document that allows you to practice driving on public roads under supervision.', 
    descriptionUrdu: 'لرننگ سرٹیفکیٹ (لرنر پرمٹ) ایک قانونی دستاویز ہے جو آپ کو نگرانی میں عوامی سڑکوں پر ڈرائیونگ کی مشق کرنے کی اجازت دیتی ہے۔',
    benefits: 'It is the first essential step towards getting a permanent driving license. It allows you to learn driving legally, ensures you understand basic road signs, and is mandatory for the final driving test.', 
    benefitsUrdu: 'یہ مستقل ڈرائیونگ لائسنس حاصل کرنے کی طرف پہلا ضروری قدم ہے۔ یہ آپ کو قانونی طور پر ڈرائیونگ سیکھنے کی اجازت دیتا ہے، اس بات کو یقینی بناتا ہے کہ آپ سڑک کے بنیادی اشاروں کو سمجھتے ہیں، اور آخری ڈرائیونگ ٹیسٹ کے لیے لازمی ہے۔',
    fee: 'Rs. 1000 + Service Charges',
    feeUrdu: '1000 روپے + سروس چارجز',
    requirements: ['Original CNIC & Copy', 'Medical Certificate', 'Photographs'],
    requirementsUrdu: ['اصل شناختی کارڈ اور کاپی', 'میڈیکل سرٹیفکیٹ', 'تصاویر']
  },  { 
    id: 14, 
    title: 'Mobile Recharge', 
    titleUrdu: 'موبائل ریچارج', 
    category: 'Payments', 
    icon: <Phone className="w-6 h-6" />,
    description: 'Instantly recharge your mobile balance for all major networks including Jazz, Telenor, Zong, and Ufone.',
    benefits: 'Save time by recharging from home. Available 24/7 with instant confirmation and secure processing.',
    fee: 'No Extra Fee (Standard Rates)',
    requirements: [
      'Mobile Number',
      'Network Provider',
      'Amount (PKR)',
      'Payment Method'
    ]
  },
];

const stats = [
  { label: 'Services Provided', value: '50+', icon: <CheckCircle2 className="w-5 h-5" /> },
  { label: 'Happy Clients', value: '10k+', icon: <UserCheck className="w-5 h-5" /> },
  { label: 'Years Experience', value: '5+', icon: <img src="input_file_0.png" alt="Logo" className="w-5 h-5 rounded-full object-cover" referrerPolicy="no-referrer" /> },
];

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13-.08-.26-.17-.38-.26v5.48c.01 1.89-.4 3.81-1.58 5.2a7.07 7.07 0 0 1-5.2 2.62c-2.02.1-4.07-.4-5.63-1.7a7.07 7.07 0 0 1-2.1-7.39c.58-2.35 2.31-4.35 4.6-5.02.31-.1.64-.17.97-.21V11.3c-.32.02-.64.09-.95.19a3.27 3.27 0 0 0-2.1 3.7c.25 1.42 1.5 2.57 2.94 2.72 1.05.1 2.14-.24 2.87-1.03.6-.65.84-1.53.82-2.41V.02z"/>
  </svg>
);

const AnimatedSlogan = ({ className, urduClassName }: { className?: string, urduClassName?: string }) => {
  const [index, setIndex] = useState(0);
  const slogans = [
    { text: "TIME SAVE SERVICES", isUrdu: false },
    { text: "Smart Digital Solutions", isUrdu: false },
    { text: "دستک مرکز عوامِ خدمت", isUrdu: true }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slogans.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative h-4 ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={`absolute inset-0 flex items-center justify-center ${slogans[index].isUrdu ? `font-urdu ${urduClassName || ''}` : 'uppercase'}`}
          dir={slogans[index].isUrdu ? 'rtl' : 'ltr'}
        >
          {slogans[index].text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 2 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-8"
      >
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-2xl border-4 border-emerald-500/30 overflow-hidden">
          <img 
            src="input_file_0.png" 
            alt="Time Save Services Logo" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -inset-4 bg-emerald-500/20 rounded-full blur-2xl -z-10"
        />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-4">
          TIME SAVE SERVICES
        </h1>
        <div className="h-8 flex items-center justify-center">
          <AnimatedSlogan 
            className="text-lg md:text-xl font-bold text-emerald-400 tracking-[0.3em]" 
            urduClassName="text-2xl tracking-normal"
          />
        </div>
      </motion.div>

      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
        className="absolute bottom-20 w-48 h-1 bg-white/10 rounded-full overflow-hidden"
      >
        <motion.div 
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-full h-full bg-emerald-500"
        />
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyValue, setPropertyValue] = useState<string>('');
  const [propertyType, setPropertyType] = useState<'urban' | 'rural'>('urban');
  const [sellerStatus, setSellerStatus] = useState<'filer' | 'non-filer' | 'late-filer'>('filer');
  const [buyerStatus, setBuyerStatus] = useState<'filer' | 'non-filer' | 'late-filer'>('filer');
  const [calculation, setCalculation] = useState<{
    stampDuty: number;
    regFee: number;
    cvt: number;
    sellerWht: number;
    buyerWht: number;
    total: number;
  } | null>(null);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showMission, setShowMission] = useState(false);
  const [showVision, setShowVision] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleContactInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*Contact Inquiry*%0A%0A` +
      `*Name:* ${contactForm.name}%0A` +
      `*Phone:* ${contactForm.phone}%0A` +
      `*Service:* ${contactForm.service}%0A` +
      `*Message:* ${contactForm.message}`;
    window.open(`https://wa.me/923046994699?text=${message}`, '_blank');
  };

  const [formData, setFormData] = useState({
    fullName: '',
    cnic: '',
    relation: 'S/O',
    guardianName: '',
    address: '',
    mobile: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, we'll just format the data for WhatsApp
    const message = `*New Application*%0A%0A` +
      `*Service:* ${selectedService.title}%0A` +
      `*Name:* ${formData.fullName}%0A` +
      `*CNIC:* ${formData.cnic}%0A` +
      `*Relation:* ${formData.relation} ${formData.guardianName}%0A` +
      `*Address:* ${formData.address}%0A` +
      `*Mobile:* ${formData.mobile}%0A%0A` +
      `*REQUIRED DOCUMENTS:*%0A` +
      `1. CNIC Front%0A` +
      `2. CNIC Back%0A` +
      `3. Fresh Front Picture%0A` +
      `4. Proof of Residence%0A%0A` +
      `_Please send these documents as a reply to this message._`;
    
    window.open(`https://wa.me/923046994699?text=${message}`, '_blank');
    setIsApplying(false);
    setSelectedService(null);
  };

  const calculateFees = () => {
    const value = parseFloat(propertyValue);
    if (isNaN(value) || value <= 0) return;

    // Stamp Duty (Buyer)
    const stampDutyRate = propertyType === 'urban' ? 0.03 : 0.02;
    // Registration Fee (Buyer)
    const regFeeRate = 0.01;
    // CVT (Buyer)
    const cvtRate = 0.02;

    // WHT Rates (FBR Tax)
    // Seller WHT
    let sellerWhtRate = 0.03; // Filer
    if (sellerStatus === 'non-filer') sellerWhtRate = 0.06;
    if (sellerStatus === 'late-filer') sellerWhtRate = 0.04;

    // Buyer WHT
    let buyerWhtRate = 0.03; // Filer
    if (buyerStatus === 'non-filer') buyerWhtRate = 0.06;
    if (buyerStatus === 'late-filer') buyerWhtRate = 0.04;

    const stampDuty = value * stampDutyRate;
    const regFee = value * regFeeRate;
    const cvt = value * cvtRate;
    const sellerWht = value * sellerWhtRate;
    const buyerWht = value * buyerWhtRate;
    const total = stampDuty + regFee + cvt + sellerWht + buyerWht;

    setCalculation({
      stampDuty,
      regFee,
      cvt,
      sellerWht,
      buyerWht,
      total
    });
  };
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['All', ...new Set(services.map(s => s.category))];

  const filteredServices = services.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         s.titleUrdu.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-emerald-950 font-sans text-white selection:bg-emerald-500/30 selection:text-white">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/80 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl border-2 border-emerald-500/30 overflow-hidden group-hover:scale-105 transition-transform">
              <img 
                src="input_file_0.png" 
                alt="Time Save Services Logo" 
                className="w-full h-full object-cover z-10" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-white leading-none">TIME SAVE SERVICES</span>
              <AnimatedSlogan 
                className="text-[10px] font-bold text-emerald-400 tracking-[0.2em] leading-none mt-1" 
                urduClassName="text-[12px] tracking-normal"
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Services', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-white/70 hover:text-emerald-400 transition-colors"
              >
                {item}
              </a>
            ))}
            <button className="bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-emerald-500 transition-all shadow-md hover:shadow-lg active:scale-95">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-slate-900 pt-24 px-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {['Home', 'Services', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-2xl font-bold text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-emerald-600 text-white py-4 rounded-2xl text-lg font-bold shadow-xl shadow-emerald-900/20">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Trusted Service Provider
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
                Your Time, <br />
                <span className="text-emerald-400">Our Priority.</span>
              </h1>
              <p className="text-xl text-white/70 mb-8 leading-relaxed max-w-lg">
                <span className="font-urdu">ٹائم سیو سروسز – آپ کا وقت، ہماری ترجیح۔</span> <br />
                We simplify government and administrative tasks so you can focus on what matters most.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-emerald-900/40 hover:bg-emerald-500 transition-all flex items-center gap-2 group">
                  Explore Services
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-2xl font-bold shadow-sm hover:bg-white/20 transition-all flex items-center gap-2">
                  Contact Us
                  <Phone className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-white/50 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square bg-white/5 backdrop-blur-md rounded-[2.5rem] shadow-2xl p-8 relative overflow-hidden group border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative h-full flex flex-col justify-center items-center text-center">
                  <div className="w-24 h-24 bg-emerald-500/20 rounded-3xl flex items-center justify-center text-emerald-400 mb-6 border border-emerald-500/30">
                    <Shield className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Secure & Reliable</h3>
                  <p className="text-white/60 max-w-xs">
                    We handle your sensitive documents with the utmost care and professionalism.
                  </p>
                  
                  <div className="mt-12 w-full space-y-4">
                    {[
                      'Punjab Land Record Authority (PLRA)',
                      'Police Character Certificate',
                      'Driving License Renewal'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shadow-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                        <span className="text-sm font-semibold text-white/80">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Floating Logo Badge */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full p-2 shadow-2xl border-4 border-emerald-500/30 z-20 hover:scale-110 transition-transform hidden lg:flex items-center justify-center overflow-hidden">
                <img 
                  src="input_file_0.png" 
                  alt="Time Save Services Logo" 
                  className="w-full h-full object-cover rounded-full" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              
              {/* Floating Element */}
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 p-6 rounded-3xl shadow-xl border border-emerald-500/30 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Fast Processing</div>
                    <div className="text-xs text-white/70">Average 24-48h turnaround</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-bold text-emerald-400 uppercase tracking-widest mb-3">Our Services</h2>
            <h3 className="text-4xl font-extrabold text-white mb-6 font-urdu">ہماری خدمات</h3>
            <p className="text-white/70 text-lg">
              Explore our wide range of administrative services designed to save your time and effort.
            </p>
            
            <div className="mt-8 flex flex-col gap-6 max-w-4xl mx-auto">
              <div className="relative max-w-md mx-auto w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input 
                  type="text" 
                  placeholder="Search services... (e.g. License, NADRA)"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-white placeholder:text-white/30"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                      selectedCategory === cat 
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-900/20' 
                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setSelectedService(service)}
                className="group bg-white/5 hover:bg-white/10 p-6 rounded-3xl border border-white/10 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white/60 group-hover:text-emerald-400 group-hover:bg-emerald-500/20 shadow-sm transition-all mb-6">
                  {service.icon}
                </div>
                <div className="mb-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {service.category}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                  {service.title}
                </h4>
                <p className="text-sm font-medium text-white/50 mb-4 font-urdu text-right" dir="rtl">
                  {service.titleUrdu}
                </p>
                <div className="flex items-center text-xs font-bold text-white/30 group-hover:text-emerald-400 transition-colors">
                  Learn More <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredServices.length === 0 && (
            <div className="text-center py-20">
              <div className="text-white/40 mb-4">No services found for "{searchQuery}"</div>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-emerald-400 font-bold hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-base font-bold text-emerald-400 uppercase tracking-widest mb-3">About Us</h2>
              <h3 className="text-4xl font-extrabold mb-8 font-urdu text-white">ہمارا تعارف</h3>
              <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                <p>
                  Time Save Services is dedicated to providing efficient and reliable administrative solutions. We understand the complexities of government procedures and aim to bridge the gap between citizens and services.
                </p>
                <p className="font-urdu text-right leading-loose" dir="rtl">
                  ٹائم سیو سروسز کا مقصد آپ کے سرکاری اور انتظامی معاملات کو آسان بنانا ہے۔ ہماری ٹیم پیشہ ورانہ مہارت کے ساتھ آپ کے کاموں کو بروقت مکمل کرنے کے لیے کوشاں ہے۔
                </p>
              </div>
              
              <div className="mt-12 grid sm:grid-cols-2 gap-6">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowMission(true)}
                  className="bg-white/5 p-6 rounded-3xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-emerald-400 font-bold">Our Mission</h4>
                    <ArrowRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <p className="text-sm text-white/50">To save time and simplify lives through professional assistance.</p>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowVision(true)}
                  className="bg-white/5 p-6 rounded-3xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-emerald-400 font-bold">Our Vision</h4>
                    <ArrowRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <p className="text-sm text-white/50">To be the most trusted administrative service partner in Pakistan.</p>
                </motion.div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-video bg-emerald-600/20 rounded-[2.5rem] overflow-hidden shadow-2xl relative group border border-white/10">
                <img 
                  src="https://picsum.photos/seed/office/800/600" 
                  alt="Office" 
                  className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl cursor-pointer hover:scale-110 transition-transform">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-slate-900 border-b-[10px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
              
              {/* Floating Logo Badge */}
              <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-white rounded-full p-2 shadow-2xl border-4 border-emerald-500/30 z-20 hover:scale-110 transition-transform flex items-center justify-center overflow-hidden">
                <img 
                  src="input_file_0.png" 
                  alt="Time Save Services Logo" 
                  className="w-full h-full object-cover rounded-full" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              
              <div className="absolute -top-6 -left-6 bg-emerald-500 text-white p-6 rounded-3xl shadow-xl">
                <div className="text-4xl font-black">5+</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">Years of Trust</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Calculator */}
      <section id="calculator" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/5 backdrop-blur-md rounded-[3rem] p-8 lg:p-16 shadow-2xl border border-white/10 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 border border-emerald-500/30">
                <Calculator className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-extrabold text-white mb-6">Registry Fee Calculator</h3>
              <h4 className="text-2xl font-bold text-emerald-400 mb-6 font-urdu">رجسٹری فیس کیلکولیٹر</h4>
              <p className="text-white/70 text-lg mb-8">
                Estimate your property registry fees instantly. Our calculator provides a breakdown of taxes and processing fees based on current government rates.
              </p>
              <p className="text-white/60 text-lg mb-8 font-urdu">
                اپنی پراپرٹی کی رجسٹری فیس کا فوری تخمینہ لگائیں۔ ہمارا کیلکولیٹر موجودہ حکومتی نرخوں کی بنیاد پر ٹیکسوں اور پروسیسنگ فیسوں کی تفصیل فراہم کرتا ہے۔
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-emerald-400 border border-white/10">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-white font-bold">Updated Rates 2026</div>
                    <div className="text-white/50 text-sm">Based on latest Punjab Finance Act</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-emerald-400 border border-white/10">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-white font-bold">Instant Estimates</div>
                    <div className="text-white/50 text-sm">Get a detailed breakdown in seconds</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white/5 rounded-3xl p-8 border border-white/10 shadow-inner">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-white/40 uppercase tracking-widest mb-3 flex justify-between">
                      <span>Property Type</span>
                      <span className="font-urdu text-emerald-400">جائیداد کی قسم</span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setPropertyType('urban')}
                        className={`py-3 rounded-xl font-bold transition-all border ${propertyType === 'urban' ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                      >
                        Urban
                      </button>
                      <button 
                        onClick={() => setPropertyType('rural')}
                        className={`py-3 rounded-xl font-bold transition-all border ${propertyType === 'rural' ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                      >
                        Rural
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-white/40 uppercase tracking-widest mb-3 flex justify-between">
                        <span>Seller Status</span>
                        <span className="font-urdu text-emerald-400">فروخت کنندہ کی حیثیت</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'filer', label: 'Filer' },
                          { id: 'non-filer', label: 'Non-Filer' },
                          { id: 'late-filer', label: 'Late Filer' }
                        ].map((status) => (
                          <button 
                            key={status.id}
                            onClick={() => setSellerStatus(status.id as any)}
                            className={`py-2 px-1 rounded-lg text-xs font-bold transition-all border ${sellerStatus === status.id ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-white/40 uppercase tracking-widest mb-3 flex justify-between">
                        <span>Buyer Status</span>
                        <span className="font-urdu text-emerald-400">خریدار کی حیثیت</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'filer', label: 'Filer' },
                          { id: 'non-filer', label: 'Non-Filer' },
                          { id: 'late-filer', label: 'Late Filer' }
                        ].map((status) => (
                          <button 
                            key={status.id}
                            onClick={() => setBuyerStatus(status.id as any)}
                            className={`py-2 px-1 rounded-lg text-xs font-bold transition-all border ${buyerStatus === status.id ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-white/40 uppercase tracking-widest mb-3 flex justify-between">
                      <span>Property Value (PKR)</span>
                      <span className="font-urdu text-emerald-400">جائیداد کی قیمت</span>
                    </label>
                    <input 
                      type="number" 
                      placeholder="e.g. 5,000,000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-white placeholder:text-white/20 font-bold text-lg"
                      value={propertyValue}
                      onChange={(e) => setPropertyValue(e.target.value)}
                    />
                  </div>

                  <button 
                    onClick={calculateFees}
                    className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-emerald-900/40 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
                  >
                    <span className="font-urdu mr-2">فیس معلوم کریں</span>
                    Calculate Fees
                    <Calculator className="w-5 h-5" />
                  </button>

                  {calculation && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 space-y-4"
                    >
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex flex-col">
                          <span className="text-white/60">Stamp Duty (Buyer)</span>
                          <span className="text-[10px] text-emerald-400/60 font-urdu">اسٹامپ ڈیوٹی (خریدار)</span>
                        </div>
                        <span className="text-white font-bold">Rs. {calculation.stampDuty.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex flex-col">
                          <span className="text-white/60">Registration Fee (Buyer)</span>
                          <span className="text-[10px] text-emerald-400/60 font-urdu">رجسٹریشن فیس (خریدار)</span>
                        </div>
                        <span className="text-white font-bold">Rs. {calculation.regFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex flex-col">
                          <span className="text-white/60">CVT (Buyer)</span>
                          <span className="text-[10px] text-emerald-400/60 font-urdu">سی وی ٹی (خریدار)</span>
                        </div>
                        <span className="text-white font-bold">Rs. {calculation.cvt.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex flex-col">
                          <span className="text-white/60">Seller WHT (FBR)</span>
                          <span className="text-[10px] text-emerald-400/60 font-urdu">فروخت کنندہ ودہولڈنگ ٹیکس</span>
                        </div>
                        <span className="text-white font-bold">Rs. {calculation.sellerWht.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex flex-col">
                          <span className="text-white/60">Buyer WHT (FBR)</span>
                          <span className="text-[10px] text-emerald-400/60 font-urdu">خریدار ودہولڈنگ ٹیکس</span>
                        </div>
                        <span className="text-white font-bold">Rs. {calculation.buyerWht.toLocaleString()}</span>
                      </div>
                      <div className="pt-4 border-t border-emerald-500/20 flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs">Total Estimate</span>
                          <span className="text-[10px] text-emerald-400/60 font-urdu">کل تخمینہ</span>
                        </div>
                        <span className="text-2xl font-black text-white">Rs. {calculation.total.toLocaleString()}</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-base font-bold text-emerald-400 uppercase tracking-widest mb-3">Contact Us</h2>
              <h3 className="text-4xl font-extrabold text-white mb-8 font-urdu">رابطہ کی معلومات</h3>
              
              <div className="space-y-8">
                {[
                  { icon: <MessageCircle />, label: 'WhatsApp', value: '+92 304 699 4 699', sub: 'Chat with us anytime', href: 'https://wa.me/923046994699' },
                  { icon: <Phone />, label: 'Phone', value: '+92 304 699 4 699', sub: 'Available Mon-Sat, 9am-6pm', href: 'tel:+923046994699' },
                  { icon: <Mail />, label: 'Email', value: 'info@timesaveservices.com', sub: 'We reply within 24 hours', href: 'mailto:info@timesaveservices.com' },
                  { icon: <MapPin />, label: 'Office', value: 'Near Nadra Office, Nahir Patri, Bhera Road, Jhawarian', sub: 'Visit us for consultation', href: 'https://www.google.com/maps/search/Nadra+Office+Jhawarian' }
                ].map((item, i) => (
                  <a key={i} href={item.href} className="flex gap-6 group">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0 border border-white/10 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30 transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white/40 uppercase tracking-wider mb-1">{item.label}</div>
                      <div className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{item.value}</div>
                      <div className="text-sm text-white/50">{item.sub}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-12 pt-12 border-t border-white/10">
                <div className="text-sm font-bold text-white uppercase tracking-widest mb-6">Follow Us</div>
                <div className="flex gap-4">
                  <a 
                    href="https://www.facebook.com/TimeSaveServices/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-emerald-400 hover:bg-emerald-500/20 transition-all border border-white/10"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.youtube.com/@timesaveservices" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-emerald-400 hover:bg-emerald-500/20 transition-all border border-white/10"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.tiktok.com/@timesaveservices" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-emerald-400 hover:bg-emerald-500/20 transition-all border border-white/10"
                  >
                    <TiktokIcon className="w-5 h-5" />
                  </a>
                  {[Twitter, Instagram].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-emerald-400 hover:bg-emerald-500/20 transition-all border border-white/10">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-[3rem] p-8 lg:p-12 border border-white/10">
              <h4 className="text-2xl font-bold text-white mb-8">Send us a Message</h4>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/70">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-white" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/70">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleContactInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-white" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/70">Service Required</label>
                  <select 
                    required
                    name="service"
                    value={contactForm.service}
                    onChange={handleContactInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-white appearance-none"
                  >
                    <option value="" className="bg-slate-900">Select a service...</option>
                    {services.map(s => <option key={s.id} value={s.title} className="bg-slate-900">{s.title}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/70">Message</label>
                  <textarea 
                    required
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactInputChange}
                    rows={4} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-white"
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-emerald-900/20 hover:bg-emerald-500 transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 overflow-hidden border border-emerald-500/20">
                <img 
                  src="input_file_0.png" 
                  alt="Time Save Services Logo" 
                  className="w-full h-full object-cover z-10" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-tighter text-white leading-none">TIME SAVE SERVICES</span>
                <AnimatedSlogan 
                  className="text-[8px] font-bold text-emerald-400 tracking-widest leading-none mt-0.5" 
                  urduClassName="text-[10px] tracking-normal"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-white/40">
              <button 
                onClick={() => setShowPrivacy(true)}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => setShowTerms(true)}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Terms & Conditions
              </button>
              <button 
                onClick={() => setShowDisclaimer(true)}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Disclaimer
              </button>
            </div>
            
            <div className="text-sm text-white/30">
              © 2026 Time Save Services. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden my-8"
              >
              <div className="p-8 lg:p-12">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      {selectedService.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{selectedService.title}</h3>
                      <p className="text-emerald-400 font-urdu text-lg" dir="rtl">{selectedService.titleUrdu}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-8">
                  {selectedService.description && (
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest">What is this?</h4>
                        {selectedService.descriptionUrdu && (
                          <span className="text-sm font-bold text-emerald-400 font-urdu" dir="rtl">یہ کیا ہے؟</span>
                        )}
                      </div>
                      <p className="text-white/70 leading-relaxed">{selectedService.description}</p>
                      {selectedService.descriptionUrdu && (
                        <p className="text-white/70 leading-relaxed font-urdu text-right mt-2" dir="rtl">{selectedService.descriptionUrdu}</p>
                      )}
                    </div>
                  )}

                  {selectedService.benefits && (
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest">Why is it necessary & Benefits?</h4>
                        {selectedService.benefitsUrdu && (
                          <span className="text-sm font-bold text-emerald-400 font-urdu" dir="rtl">یہ کیوں ضروری ہے اور اس کے فوائد کیا ہیں؟</span>
                        )}
                      </div>
                      <p className="text-white/70 leading-relaxed">{selectedService.benefits}</p>
                      {selectedService.benefitsUrdu && (
                        <p className="text-white/70 leading-relaxed font-urdu text-right mt-2" dir="rtl">{selectedService.benefitsUrdu}</p>
                      )}
                    </div>
                  )}

                  {selectedService.requirements && (
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest">Personal Details Required</h4>
                        {selectedService.requirementsUrdu && (
                          <span className="text-sm font-bold text-emerald-400 font-urdu" dir="rtl">ضروری دستاویزات</span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedService.requirements.map((req: string, i: number) => (
                          <div key={i} className="flex flex-col gap-1 bg-white/5 p-3 rounded-xl border border-white/10">
                            <div className="flex items-center gap-3">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span className="text-sm text-white/80">{req}</span>
                            </div>
                            {selectedService.requirementsUrdu && selectedService.requirementsUrdu[i] && (
                              <div className="text-xs text-white/40 font-urdu text-right pr-7" dir="rtl">
                                {selectedService.requirementsUrdu[i]}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-6 items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest">Service Fee</h4>
                        {selectedService.feeUrdu && (
                          <span className="text-xs font-bold text-emerald-400 font-urdu" dir="rtl">سروس فیس</span>
                        )}
                      </div>
                      <div className="text-2xl font-black text-emerald-400">
                        {selectedService.fee || 'Contact for Pricing'}
                      </div>
                      {selectedService.feeUrdu && (
                        <div className="text-sm font-bold text-white/40 font-urdu" dir="rtl">
                          {selectedService.feeUrdu}
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={() => setIsApplying(true)}
                      className="w-full sm:w-auto bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
                    >
                      Apply Now
                      <MessageCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Mission Modal */}
      <AnimatePresence>
        {showMission && (
          <div className="fixed inset-0 z-[120] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMission(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl my-8 overflow-hidden"
              >
              <div className="p-8 lg:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      <Clock className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">Our Mission</h2>
                      <p className="text-emerald-400 font-bold font-urdu">ہمارا مشن</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowMission(false)}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-10">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-xl text-white/90 leading-relaxed font-medium pl-4">
                      Our mission is to simplify administrative and government-related processes for the citizens of Pakistan. We strive to provide a transparent, efficient, and accessible digital platform that saves time and reduces the complexities of traditional paperwork. By leveraging technology, we aim to empower individuals with easy access to essential services like land records, police verifications, and licensing, ensuring a smarter and more digital future for all.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -right-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-2xl text-white/90 leading-loose font-urdu text-right pr-4" dir="rtl">
                      ہمارا مشن پاکستان کے شہریوں کے لیے انتظامی اور حکومتی عمل کو آسان بنانا ہے۔ ہم ایک شفاف، موثر اور قابل رسائی ڈیجیٹل پلیٹ فارم فراہم کرنے کی کوشش کرتے ہیں جو وقت بچاتا ہے اور روایتی کاغذی کارروائی کی پیچیدگیوں کو کم کرتا ہے۔ ٹیکنالوجی کا فائدہ اٹھاتے ہوئے، ہمارا مقصد افراد کو زمین کے ریکارڈ، پولیس کی تصدیق، اور لائسنسنگ جیسی ضروری خدمات تک آسان رسائی کے ساتھ بااختیار بنانا ہے، جو سب کے لیے ایک بہتر اور ڈیجیٹل مستقبل کو یقینی بنانا ہے۔
                    </p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex justify-center">
                  <button 
                    onClick={() => setShowMission(false)}
                    className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95"
                  >
                    Got it
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Vision Modal */}
      <AnimatePresence>
        {showVision && (
          <div className="fixed inset-0 z-[120] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVision(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl my-8 overflow-hidden"
              >
              <div className="p-8 lg:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      <Shield className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">Our Vision</h2>
                      <p className="text-emerald-400 font-bold font-urdu">ہمارا وژن</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowVision(false)}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-10">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-xl text-white/90 leading-relaxed font-medium pl-4">
                      To be the leading digital facilitator for administrative services in Pakistan, known for trust, speed, and innovation, making every citizen's interaction with the government seamless and stress-free.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -right-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-2xl text-white/90 leading-loose font-urdu text-right pr-4" dir="rtl">
                      پاکستان میں انتظامی خدمات کے لیے معروف ڈیجیٹل سہولت کار بننا، جو اعتماد، رفتار اور جدت کے لیے جانا جاتا ہے، ہر شہری کے حکومت کے ساتھ تعامل کو ہموار اور تناؤ سے پاک بناتا ہے۔
                    </p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex justify-center">
                  <button 
                    onClick={() => setShowVision(false)}
                    className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95"
                  >
                    Got it
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Disclaimer Modal */}
      <AnimatePresence>
        {showDisclaimer && (
          <div className="fixed inset-0 z-[120] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDisclaimer(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl my-8 overflow-hidden"
              >
              <div className="p-8 lg:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      <AlertTriangle className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">Disclaimer</h2>
                      <p className="text-emerald-400 font-bold font-urdu">دستبرداری</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowDisclaimer(false)}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-10">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-xl text-white/90 leading-relaxed font-medium pl-4">
                      Time Save Services is a private facilitation platform and is NOT an official government website or department. We assist users in navigating administrative processes for a fee. While we strive for accuracy, we do not guarantee the outcome of any application, as the final decision rests with the respective government authorities.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -right-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-2xl text-white/90 leading-loose font-urdu text-right pr-4" dir="rtl">
                      ٹائم سیو سروسز ایک نجی سہولت کاری کا پلیٹ فارم ہے اور یہ کوئی سرکاری ویب سائٹ یا محکمہ نہیں ہے۔ ہم فیس کے عوض انتظامی عمل میں صارفین کی مدد کرتے ہیں۔ اگرچہ ہم درستگی کے لیے کوشش کرتے ہیں، ہم کسی بھی درخواست کے نتیجے کی ضمانت نہیں دیتے، کیونکہ حتمی فیصلہ متعلقہ سرکاری حکام کے پاس ہوتا ہے۔
                    </p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex justify-center">
                  <button 
                    onClick={() => setShowDisclaimer(false)}
                    className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95"
                  >
                    Understood
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Terms & Conditions Modal */}
      <AnimatePresence>
        {showTerms && (
          <div className="fixed inset-0 z-[120] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTerms(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl my-8 overflow-hidden"
              >
              <div className="p-8 lg:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      <FileText className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">Terms & Conditions</h2>
                      <p className="text-emerald-400 font-bold font-urdu">شرائط و ضوابط</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowTerms(false)}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-10">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-xl text-white/90 leading-relaxed font-medium pl-4">
                      By using Time Save Services, you agree to provide accurate and complete information for all service requests. We act as facilitators and are not responsible for delays caused by government departments or incorrect information provided by the user. All fees paid for processing are non-refundable once the application has been submitted to the respective department.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -right-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-2xl text-white/90 leading-loose font-urdu text-right pr-4" dir="rtl">
                      ٹائم سیو سروسز کا استعمال کرتے ہوئے، آپ تمام سروس کی درخواستوں کے لیے درست اور مکمل معلومات فراہم کرنے سے اتفاق کرتے ہیں۔ ہم سہولت کار کے طور پر کام کرتے ہیں اور سرکاری محکموں کی طرف سے تاخیر یا صارف کی طرف سے فراہم کردہ غلط معلومات کے ذمہ دار نہیں ہیں۔ پروسیسنگ کے لیے ادا کی گئی تمام فیسیں ناقابل واپسی ہیں جب متعلقہ محکمے کو درخواست جمع کر دی جائے۔
                    </p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex justify-center">
                  <button 
                    onClick={() => setShowTerms(false)}
                    className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95"
                  >
                    I Agree
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacy && (
          <div className="fixed inset-0 z-[120] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacy(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl my-8 overflow-hidden"
              >
              <div className="p-8 lg:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                      <Shield className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">Privacy Policy</h2>
                      <p className="text-emerald-400 font-bold font-urdu">رازداری کی پالیسی</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowPrivacy(false)}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-10">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-xl text-white/90 leading-relaxed font-medium pl-4">
                      At Time Save Services, we value your privacy. We collect only the information necessary to process your administrative requests, such as your name, CNIC, and contact details. We do not share your personal data with third parties except as required by law or to fulfill your service request. Your data is stored securely and used solely for the purpose of providing you with our services.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -right-4 top-0 bottom-0 w-1 bg-emerald-500 rounded-full opacity-50" />
                    <p className="text-2xl text-white/90 leading-loose font-urdu text-right pr-4" dir="rtl">
                      ٹائم سیو سروسز میں، ہم آپ کی رازداری کی قدر کرتے ہیں۔ ہم صرف وہی معلومات جمع کرتے ہیں جو آپ کی انتظامی درخواستوں پر کارروائی کے لیے ضروری ہیں، جیسے کہ آپ کا نام، شناختی کارڈ نمبر، اور رابطے کی تفصیلات۔ ہم آپ کا ذاتی ڈیٹا تیسرے فریق کے ساتھ شیئر نہیں کرتے سوائے اس کے کہ قانون کے مطابق ضرورت ہو یا آپ کی سروس کی درخواست کو پورا کرنے کے لیے۔ آپ کا ڈیٹا محفوظ طریقے سے محفوظ کیا جاتا ہے اور صرف آپ کو ہماری خدمات فراہم کرنے کے مقصد کے لیے استعمال کیا جاتا ہے۔
                    </p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex justify-center">
                  <button 
                    onClick={() => setShowPrivacy(false)}
                    className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Application Form Modal */}
      <AnimatePresence>
        {isApplying && (
          <div className="fixed inset-0 z-[110] overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsApplying(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl my-8"
              >
              <div className="p-8 lg:p-10">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl border-2 border-emerald-500/30 overflow-hidden">
                      <img 
                        src="input_file_0.png" 
                        alt="Time Save Services Logo" 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white mb-1">Application Form</h2>
                      <p className="text-emerald-400 font-bold">{selectedService?.title}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsApplying(false)}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                        <input 
                          required
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">CNIC Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                        <input 
                          required
                          type="text"
                          name="cnic"
                          value={formData.cnic}
                          onChange={handleInputChange}
                          placeholder="xxxxx-xxxxxxx-x"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Relationship</label>
                      <div className="flex gap-2">
                        <select 
                          name="relation"
                          value={formData.relation}
                          onChange={handleInputChange}
                          className="bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                        >
                          <option value="S/O">S/O</option>
                          <option value="D/O">D/O</option>
                          <option value="F/O">F/O</option>
                          <option value="W/F">W/F</option>
                        </select>
                        <input 
                          required
                          type="text"
                          name="guardianName"
                          value={formData.guardianName}
                          onChange={handleInputChange}
                          placeholder="Guardian Name"
                          className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Mobile Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                        <input 
                          required
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          placeholder="03xx-xxxxxxx"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Full Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-5 h-5 text-white/20" />
                      <textarea 
                        required
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your complete residential address"
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all resize-none"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                    <p className="text-sm text-emerald-400 font-bold text-center">
                      Note: After clicking submit, please send your CNIC (Front/Back), Fresh Pic, and Proof of Residence on WhatsApp.
                    </p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-emerald-500 transition-all flex items-center justify-center gap-3 mt-4"
                  >
                    Submit Application
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923046994699" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-emerald-500 text-white p-4 rounded-full shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
