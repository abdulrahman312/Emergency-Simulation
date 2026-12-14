import React, { useEffect, useRef, useState } from 'react';
import {
  Siren,
  Volume2,
  VolumeX,
  CheckCircle2,
  RotateCcw,
  Home,
  Globe,
  ShieldCheck,
  HeartPulse,
  AlertTriangle,
  Shield,
  Wind,
  DoorClosed,
  ArrowRight,
  ArrowLeft,
  Lock,
  PhoneCall,
  Car,
  Building2,
  Bell,
  Smartphone,
  VideoOff,
  MessageSquare,
  Ban,
  Users,
} from 'lucide-react';
import { Language } from '../utils/simulationLogic';
import { WindowClearanceIcon } from './SafetyInstructionIcons';

interface HomeAwarenessSimulationModalProps {
  lang: Language;
  onToggleLanguage: () => void;
  onCloseSimulation: () => void;
}

interface HomeSummaryCard {
  icon: React.ReactNode;
  bgClass: string;
  iconBorderClass: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

interface HomeActionPoint {
  icon: React.ReactNode;
  iconBgClass: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

interface HomeStageConfig {
  stageNumber: 1 | 2 | 3 | 4 | 5;
  codeLabel: string;
  titleEn: string;
  titleAr: string;
  shortTabEn: string;
  shortTabAr: string;
  summaryEn: string;
  summaryAr: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  visualCaptionEn: string;
  visualCaptionAr: string;
  mediaAltEn: string;
  mediaAltAr: string;
  badgePillClass: string;
  accentBorderClass: string;
  buttonGradient: string;
  completeBtnEn: string;
  completeBtnAr: string;
  headerIcon: React.ReactNode;
  headerIconBoxClass: string;
  summaryCards: HomeSummaryCard[];
  points: HomeActionPoint[];
}

export const HomeAwarenessSimulationModal: React.FC<HomeAwarenessSimulationModalProps> = ({
  lang,
  onToggleLanguage,
  onCloseSimulation,
}) => {
  const isAr = lang === 'ar';
  const sirenVideoRef = useRef<HTMLVideoElement | null>(null);
  const stageMutedVideoRef = useRef<HTMLVideoElement | null>(null);

  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [volumePercent, setVolumePercent] = useState<number>(50);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [completedStages, setCompletedStages] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
  ]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const completedCount = completedStages.filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 5) * 100);

  // Sync volume & mute state with bottom-right siren video
  useEffect(() => {
    const vid = sirenVideoRef.current;
    if (!vid) return;
    vid.volume = Math.max(0, Math.min(1, volumePercent / 100));
    vid.muted = isMuted || volumePercent === 0;
  }, [volumePercent, isMuted]);

  // Start siren video playback on mount and ensure clean audio stop on unmount
  useEffect(() => {
    const vid = sirenVideoRef.current;
    if (!vid) return;
    vid.volume = 0.5;
    vid.play().catch(() => {});

    return () => {
      vid.pause();
      vid.muted = true;
      vid.currentTime = 0;
    };
  }, []);

  // Enforce strict mute on left-side instructional videos (Stage 1 & Stage 3) and reset image error state on stage change
  useEffect(() => {
    setImgFailed(false);
    const vid = stageMutedVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.volume = 0;
    vid.play().catch(() => {});
  }, [currentStageIndex]);

  // Pause siren video only when all 5 awareness stages are completed
  useEffect(() => {
    const vid = sirenVideoRef.current;
    if (!vid) return;
    if (isCompleted) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [isCompleted]);

  const STAGES: HomeStageConfig[] = [
    {
      stageNumber: 1,
      codeLabel: '01',
      titleEn: '01. Stay Calm & Alert Family',
      titleAr: '٠١. الهدوء وإبلاغ الأسرة',
      shortTabEn: '01. Stay Calm & Alert',
      shortTabAr: '٠١. الهدوء وإبلاغ الأسرة',
      summaryEn:
        'Recognize the outdoor siren or National Early Warning alert right away, stay calm, and alert everyone at home.',
      summaryAr:
        'تعرّف على صافرة الإنذار أو تنبيه الإنذار المبكر فوراً، وحافظ على هدوئك، وأبلغ جميع أفراد الأسرة.',
      mediaType: 'video',
      mediaSrc: '/videos/Home_Alert_Calm.mp4',
      visualCaptionEn: '01. Recognize the Alert & Inform Your Family Calmly',
      visualCaptionAr: '٠١. التعرّف على الإنذار وإبلاغ الأسرة بهدوء',
      mediaAltEn: 'Family staying calm at home when recognizing an emergency alert',
      mediaAltAr: 'أسرة تحافظ على هدوئها في المنزل عند سماع التنبيه',
      badgePillClass: 'bg-sky-100 text-sky-900 border-sky-200',
      accentBorderClass: 'border-[#0F4C81]',
      buttonGradient: 'linear-gradient(135deg, #0F4C81 0%, #0D9488 100%)',
      completeBtnEn: 'Complete Stage 1 - Continue to Stage 2',
      completeBtnAr: 'إتمام المرحلة ١ - الانتقال إلى المرحلة ٢',
      headerIcon: <Bell className="w-6 h-6 text-[#0F4C81]" aria-hidden="true" />,
      headerIconBoxClass: 'bg-sky-50 border-sky-200',
      summaryCards: [
        {
          icon: <HeartPulse className="w-6 h-6 text-[#0284C7]" />,
          bgClass: 'bg-sky-50/90 border-2 border-sky-200',
          iconBorderClass: 'border-sky-200',
          titleEn: 'Stop Activity Now',
          titleAr: 'توقف عن النشاط فوراً',
          descEn: 'Stop playing or studying immediately when the alert sounds.',
          descAr: 'توقف عن اللعب أو الدراسة فور سماع صافرة الإنذار.',
        },
        {
          icon: <Users className="w-6 h-6 text-[#0D9488]" />,
          bgClass: 'bg-teal-50/90 border-2 border-teal-200',
          iconBorderClass: 'border-teal-200',
          titleEn: 'Alert Everyone',
          titleAr: 'أبلغ الجميع بهدوء',
          descEn: 'Inform parents and family members in all rooms calmly.',
          descAr: 'أبلغ والديك وجميع أفراد الأسرة في الغرف بهدوء.',
        },
        {
          icon: <ShieldCheck className="w-6 h-6 text-[#059669]" />,
          bgClass: 'bg-emerald-50/90 border-2 border-emerald-200',
          iconBorderClass: 'border-emerald-200',
          titleEn: 'Official News Only',
          titleAr: 'المصادر الرسمية فقط',
          descEn: "Follow parents' guidance and official alerts; ignore rumors.",
          descAr: 'اتبع توجيهات الوالدين والتنبيهات الرسمية وتجاهل الشائعات.',
        },
      ],
      points: [
        {
          icon: <Bell className="w-5 h-5 text-[#0F4C81]" />,
          iconBgClass: 'bg-sky-50 border-sky-200',
          titleEn: 'Recognize the Alert Immediately',
          titleAr: 'التعرّف على الإنذار فوراً',
          descEn:
            'Whether you hear the outdoor siren or receive the National Early Warning alert on a phone, stop playing or studying right away.',
          descAr:
            'سواء سمعت صافرة الإنذار الخارجية أو وصل تنبيه المنصة الوطنية للإنذار المبكر على الهاتف، توقف عن اللعب أو الدراسة فوراً.',
        },
        {
          icon: <Users className="w-5 h-5 text-[#0D9488]" />,
          iconBgClass: 'bg-teal-50 border-teal-200',
          titleEn: 'Stay Calm & Inform Adults',
          titleAr: 'الهدوء وإبلاغ الكبار',
          descEn:
            'Do not panic or run outside. Immediately notify your parents, older siblings, or everyone in the house—including anyone in separate rooms.',
          descAr:
            'لا تصب بالهلع ولا تركض إلى الخارج. أبلغ والديك أو إخوتك الكبار وجميع من في المنزل فوراً، بمن فيهم الموجودون في الغرف الأخرى.',
        },
        {
          icon: <Smartphone className="w-5 h-5 text-[#0284C7]" />,
          iconBgClass: 'bg-sky-50 border-sky-200',
          titleEn: 'Grab Only Essentials',
          titleAr: 'إبقاء الضروريات فقط',
          descEn:
            'Keep a charged phone nearby to receive official Civil Defense updates, and leave toys or bags behind.',
          descAr:
            'احتفظ بهاتف مشحون بالقرب لتلقي تحديثات الدفاع المدني الرسمية، واترك الألعاب والحقائب خلفك.',
        },
        {
          icon: <ShieldCheck className="w-5 h-5 text-[#059669]" />,
          iconBgClass: 'bg-emerald-50 border-emerald-200',
          titleEn: 'Listen to Parents & Official Channels',
          titleAr: 'الاستماع للوالدين والقنوات الرسمية',
          descEn:
            "Follow your parents' instructions and trust only official announcements—never rumors or forwarded messages.",
          descAr:
            'اتبع تعليمات والديك واعتمد فقط على البيانات الرسمية وتجاهل الشائعات والرسائل المتداولة.',
        },
      ],
    },
    {
      stageNumber: 2,
      codeLabel: '02',
      titleEn: '02. Move to an Interior Safe Room',
      titleAr: '٠٢. الانتقال إلى غرفة داخلية آمنة',
      shortTabEn: '02. Interior Safe Room',
      shortTabAr: '٠٢. الغرفة الداخلية الآمنة',
      summaryEn:
        'Move immediately with your family to a windowless interior room or central hallway away from glass and balconies.',
      summaryAr:
        'انتقل فوراً مع أسرتك إلى غرفة داخلية بدون نوافذ أو ممر داخلي بعيداً عن الزجاج والشرفات.',
      mediaType: 'image',
      mediaSrc: '/images/Home_Safe_Room.jpeg',
      visualCaptionEn: '02. Move to an Interior Room Away from Glass & Balconies',
      visualCaptionAr: '٠٢. الانتقال إلى غرفة داخلية بعيداً عن الزجاج والشرفات',
      mediaAltEn: 'Move to an interior room away from glass windows and balconies',
      mediaAltAr: 'الانتقال إلى غرفة داخلية بعيداً عن النوافذ الزجاجية والشرفات',
      badgePillClass: 'bg-teal-100 text-teal-900 border-teal-200',
      accentBorderClass: 'border-[#0D9488]',
      buttonGradient: 'linear-gradient(135deg, #0D9488 0%, #0F4C81 100%)',
      completeBtnEn: 'Complete Stage 2 - Continue to Stage 3',
      completeBtnAr: 'إتمام المرحلة ٢ - الانتقال إلى المرحلة ٣',
      headerIcon: <Shield className="w-6 h-6 text-[#0D9488]" aria-hidden="true" />,
      headerIconBoxClass: 'bg-teal-50 border-teal-200',
      summaryCards: [
        {
          icon: <DoorClosed className="w-6 h-6 text-[#0D9488]" />,
          bgClass: 'bg-teal-50/90 border-2 border-teal-200',
          iconBorderClass: 'border-teal-200',
          titleEn: '1. Inner Room or Hallway',
          titleAr: '١. غرفة داخلية أو ممر',
          descEn: 'Move to a windowless interior room, central hallway, or ground-floor stairwell.',
          descAr: 'انتقل إلى غرفة داخلية بدون نوافذ أو ممر داخلي أو درج الدور الأرضي.',
        },
        {
          icon: <Ban className="w-6 h-6 text-[#EF4444]" />,
          bgClass: 'bg-red-50/90 border-2 border-red-200',
          iconBorderClass: 'border-red-200',
          titleEn: '2. No Balconies or Rooftops',
          titleAr: '٢. ممنوع الشرفات والأسطح',
          descEn: 'Never go to balconies, yards, or rooftops to look at the sky.',
          descAr: 'لا تخرج أبداً إلى الشرفات أو الفناء أو السطح للنظر إلى السماء.',
        },
      ],
      points: [
        {
          icon: <Home className="w-5 h-5 text-[#0D9488]" />,
          iconBgClass: 'bg-teal-50 border-teal-200',
          titleEn: 'Choose an Interior Room',
          titleAr: 'اختيار غرفة داخلية',
          descEn:
            'Move immediately to a windowless inner room, central hallway, or interior ground-floor stairwell.',
          descAr:
            'انتقل فوراً إلى غرفة داخلية خالية من النوافذ أو ممر وسطي أو بئر درج داخلي في الدور الأرضي.',
        },
        {
          icon: <WindowClearanceIcon className="w-5 h-5 text-[#EF4444]" />,
          iconBgClass: 'bg-red-50 border-red-200',
          titleEn: 'Stay Away from Glass & Exterior Walls',
          titleAr: 'الابتعاد عن الزجاج والجدران الخارجية',
          descEn:
            'Keep well clear of large windows, sliding glass doors, and heavy hanging lights.',
          descAr:
            'ابتعد تماماً عن النوافذ الكبيرة والأبواب الزجاجية المنزلقة ووحدات الإضاءة المعلقة.',
        },
        {
          icon: <AlertTriangle className="w-5 h-5 text-[#DC2626]" />,
          iconBgClass: 'bg-red-50 border-red-200',
          titleEn: 'NEVER Go to Balconies or Rooftops',
          titleAr: 'يُمنع الصعود للأسطح أو الخروج للشرفات',
          descEn:
            'Do not step onto the balcony, yard, or roof to watch—these are the most exposed areas.',
          descAr:
            'لا تخرج إلى الشرفة أو الحوش أو السطح للمشاهدة، فهي أكثر الأماكن تعرضاً للخطر.',
        },
        {
          icon: <DoorClosed className="w-5 h-5 text-[#059669]" />,
          iconBgClass: 'bg-emerald-50 border-emerald-200',
          titleEn: 'Close Doors & Stay Low',
          titleAr: 'إغلاق الأبواب والجلوس بمستوى منخفض',
          descEn:
            'Close interior doors behind you and sit away from glass until the danger has passed.',
          descAr:
            'أغلق الأبواب الداخلية خلفك واجلس بعيداً عن أي زجاج حتى زوال الخطر.',
        },
      ],
    },
    {
      stageNumber: 3,
      codeLabel: '03',
      titleEn: '03. Outdoors & In a Car Safety',
      titleAr: '٠٣. السلامة في الخارج وداخل السيارة',
      shortTabEn: '03. Outdoors & Car',
      shortTabAr: '٠٣. في الخارج والسيارة',
      summaryEn:
        'If outside or riding in a car, enter a sturdy building away from glass or pull over safely away from bridges.',
      summaryAr:
        'إذا كنت في الخارج أو داخل سيارة، ادخل أقرب مبنى متين بعيداً عن الزجاج أو توقف بأمان بعيداً عن الجسور.',
      mediaType: 'video',
      mediaSrc: '/videos/Outdoor_Car_Safety.mp4',
      visualCaptionEn: '03. Enter a Sturdy Building or Pull Over Safely Away from Bridges',
      visualCaptionAr: '٠٣. دخول مبنى آمن أو التوقف بالسيارة بعيداً عن الجسور',
      mediaAltEn: 'Safety procedures when outdoors or riding in a car during an emergency alert',
      mediaAltAr: 'إجراءات السلامة عند التواجد في الخارج أو داخل السيارة أثناء الإنذار',
      badgePillClass: 'bg-amber-100 text-amber-900 border-amber-200',
      accentBorderClass: 'border-[#F59E0B]',
      buttonGradient: 'linear-gradient(135deg, #D97706 0%, #EA580C 100%)',
      completeBtnEn: 'Complete Stage 3 - Continue to Stage 4',
      completeBtnAr: 'إتمام المرحلة ٣ - الانتقال إلى المرحلة ٤',
      headerIcon: <Car className="w-6 h-6 text-[#D97706]" aria-hidden="true" />,
      headerIconBoxClass: 'bg-amber-50 border-amber-200',
      summaryCards: [
        {
          icon: <Building2 className="w-6 h-6 text-[#0F4C81]" />,
          bgClass: 'bg-sky-50/90 border-2 border-sky-200',
          iconBorderClass: 'border-sky-200',
          titleEn: '1. Enter Nearest Building',
          titleAr: '١. دخول أقرب مبنى',
          descEn: 'Go inside a shop, mall, mosque, or lobby away from glass.',
          descAr: 'ادخل إلى متجر أو مركز تجاري أو مسجد أو بهو مبنى بعيداً عن الزجاج.',
        },
        {
          icon: <Car className="w-6 h-6 text-[#D97706]" />,
          bgClass: 'bg-amber-50/90 border-2 border-amber-200',
          iconBorderClass: 'border-amber-200',
          titleEn: '2. Pull Over Safely',
          titleAr: '٢. التوقف بأمان',
          descEn: 'In a car, stop safely away from bridges, overpasses, and tall towers.',
          descAr: 'في السيارة، توقف على جانب الطريق بعيداً عن الجسور والأنفاق والأبراج العالية.',
        },
        {
          icon: <ShieldCheck className="w-6 h-6 text-[#059669]" />,
          bgClass: 'bg-emerald-50/90 border-2 border-emerald-200',
          iconBorderClass: 'border-emerald-200',
          titleEn: '3. Stay Put & Calm',
          titleAr: '٣. الثبات والهدوء',
          descEn: 'Turn on hazard lights and remain calm until it is safe.',
          descAr: 'شغّل إشارات التحذير (الفلشر) وابقَ هادئاً في مكانك حتى زوال الخطر.',
        },
      ],
      points: [
        {
          icon: <Building2 className="w-5 h-5 text-[#0F4C81]" />,
          iconBgClass: 'bg-sky-50 border-sky-200',
          titleEn: 'If Walking Outdoors',
          titleAr: 'عند المشي في الخارج',
          descEn:
            'Enter the nearest sturdy building immediately—such as a shop, mall, mosque, or office lobby—and move away from glass storefronts.',
          descAr:
            'ادخل فوراً إلى أقرب مبنى متين مثل متجر أو مول أو مسجد أو بهو مبنى، وابتعد عن الواجهات الزجاجية.',
        },
        {
          icon: <Shield className="w-5 h-5 text-[#0D9488]" />,
          iconBgClass: 'bg-teal-50 border-teal-200',
          titleEn: 'No Building Nearby?',
          titleAr: 'إذا لم يتوفر مبنى قريب',
          descEn:
            'Take cover behind a solid concrete wall or barrier, staying away from open parking lots, wide streets, and tall glass towers.',
          descAr:
            'احتمِ خلف جدار خرساني أو حاجز متين، وابتعد عن الساحات المفتوحة والشوارع الواسعة والأبراج الزجاجية.',
        },
        {
          icon: <Car className="w-5 h-5 text-[#D97706]" />,
          iconBgClass: 'bg-amber-50 border-amber-200',
          titleEn: 'If Riding in a Car',
          titleAr: 'عند الركوب في السيارة',
          descEn:
            'Pull over safely to the side of the road, away from bridges, overpasses, and high-rise buildings, turn on hazard lights, and stay calm inside.',
          descAr:
            'توقف بأمان على جانب الطريق بعيداً عن الجسور والكباري والمباني الشاهقة، وشغّل أضواء التحذير، وابقَ هادئاً بالداخل.',
        },
        {
          icon: <Ban className="w-5 h-5 text-[#EF4444]" />,
          iconBgClass: 'bg-red-50 border-red-200',
          titleEn: 'Never Run Toward Sounds',
          titleAr: 'عدم التوجه نحو الأصوات',
          descEn:
            'Do not walk or drive toward sirens, smoke, or open areas to see what is happening.',
          descAr:
            'لا تمشِ ولا تقُد السيارة باتجاه أصوات الإنذار أو الدخان أو الأماكن المفتوحة لمشاهدة ما يحدث.',
        },
      ],
    },
    {
      stageNumber: 4,
      codeLabel: '04',
      titleEn: '04. Stay Sheltered & No Filming',
      titleAr: '٠٤. البقاء في المأوى ومنع التصوير',
      shortTabEn: '04. Stay Put & Calm',
      shortTabAr: '٠٤. البقاء ومنع التصوير',
      summaryEn:
        'Remain sheltered until the official All-Clear, practice 4-4-8 calm breathing, never film scenes, and text instead of calling.',
      summaryAr:
        'ابقَ في المكان الآمن حتى الإشعار الرسمي، وطبّق التنفس ٤-٤-٨، ولا تصوّر أبداً، واستخدم الرسائل القصيرة.',
      mediaType: 'image',
      mediaSrc: '/images/Stay_Put_No_Filming.jpeg',
      visualCaptionEn: '04. Wait for the All-Clear, Breathe Calmly & Never Film',
      visualCaptionAr: '٠٤. انتظار زوال الخطر، التنفس بهدوء، ومنع التصوير',
      mediaAltEn: 'Stay sheltered inside, practice calm breathing, and do not film or post videos',
      mediaAltAr: 'البقاء في المأوى الداخلي وتطبيق التنفس الهادئ ومنع التصوير',
      badgePillClass: 'bg-teal-100 text-teal-900 border-teal-200',
      accentBorderClass: 'border-[#0D9488]',
      buttonGradient: 'linear-gradient(135deg, #0D9488 0%, #059669 100%)',
      completeBtnEn: 'Complete Stage 4 - Continue to Stage 5',
      completeBtnAr: 'إتمام المرحلة ٤ - الانتقال إلى المرحلة ٥',
      headerIcon: <VideoOff className="w-6 h-6 text-[#0D9488]" aria-hidden="true" />,
      headerIconBoxClass: 'bg-teal-50 border-teal-200',
      summaryCards: [
        {
          icon: <Wind className="w-6 h-6 text-[#0D9488]" />,
          bgClass: 'bg-teal-50/90 border-2 border-teal-200',
          iconBorderClass: 'border-teal-200',
          titleEn: '1. Breathe Calmly (4-4-8)',
          titleAr: '١. التنفس الهادئ (٤-٤-٨)',
          descEn: 'Inhale 4s, hold 4s, exhale 8s to stay calm.',
          descAr: 'شهيق ٤ ثوانٍ، حبس ٤ ثوانٍ، زفير ٨ ثوانٍ للهدوء.',
        },
        {
          icon: <VideoOff className="w-6 h-6 text-[#EF4444]" />,
          bgClass: 'bg-red-50/90 border-2 border-red-200',
          iconBorderClass: 'border-red-200',
          titleEn: '2. Do Not Film or Share',
          titleAr: '٢. ممنوع التصوير أو النشر',
          descEn: 'Never film windows, the sky, or emergency scenes.',
          descAr: 'لا تصوّر النوافذ أو السماء أو مواقع الحوادث أبداً.',
        },
        {
          icon: <MessageSquare className="w-6 h-6 text-[#0F4C81]" />,
          bgClass: 'bg-sky-50/90 border-2 border-sky-200',
          iconBorderClass: 'border-sky-200',
          titleEn: "3. Text, Don't Call",
          titleAr: '٣. راسل ولا تتصل',
          descEn: 'Send short texts so phone lines stay open for emergencies.',
          descAr: 'أرسل رسائل نصية قصيرة لتبقى خطوط الاتصال متاحة للطوارئ.',
        },
      ],
      points: [
        {
          icon: <Shield className="w-5 h-5 text-[#0D9488]" />,
          iconBgClass: 'bg-teal-50 border-teal-200',
          titleEn: 'Remain Inside Until the All-Clear',
          titleAr: 'البقاء بالداخل حتى إشعار زوال الخطر',
          descEn:
            'Even if everything sounds quiet, do not step outside until the official All-Clear siren or phone message arrives.',
          descAr:
            'حتى لو بدا الجو هادئاً، لا تخرج من المكان الآمن إلا بعد سماع صافرة الانتهاء أو وصول الرسالة الرسمية.',
        },
        {
          icon: <Wind className="w-5 h-5 text-[#0284C7]" />,
          iconBgClass: 'bg-sky-50 border-sky-200',
          titleEn: 'Practice 4-4-8 Calm Breathing',
          titleAr: 'تطبيق تمرين التنفس ٤-٤-٨',
          descEn:
            'Inhale for 4 seconds, hold for 4 seconds, and exhale slowly for 8 seconds to keep your heart rate steady.',
          descAr:
            'خذ شهيقاً لمدة ٤ ثوانٍ، واحتفظ بالنفس ٤ ثوانٍ، ثم أخرج الزفير ببطء خلال ٨ ثوانٍ لتنظيم ضربات القلب.',
        },
        {
          icon: <VideoOff className="w-5 h-5 text-[#EF4444]" />,
          iconBgClass: 'bg-red-50 border-red-200',
          titleEn: 'No Filming or Posting Videos',
          titleAr: 'ممنوع التصوير أو نشر المقاطع',
          descEn:
            'Never film the sky, windows, or emergency scenes—filming puts you in danger and violates official regulations.',
          descAr:
            'لا تقم بتصوير السماء أو النوافذ أو المشاهد الطارئة أبداً، فالتصوير يعرضك للخطر ويخالف التعليمات الرسمية.',
        },
        {
          icon: <MessageSquare className="w-5 h-5 text-[#0F4C81]" />,
          iconBgClass: 'bg-sky-50 border-sky-200',
          titleEn: 'Send Short Texts, Not Calls',
          titleAr: 'استخدم الرسائل القصيرة بدل المكالمات',
          descEn:
            'If checking on relatives, send a brief text message so phone networks stay open for emergency responders.',
          descAr:
            'للاطمئنان على الأقارب أرسل رسالة نصية مختصرة لتبقى شبكات الاتصال مفتوحة لفرق الطوارئ.',
        },
      ],
    },
    {
      stageNumber: 5,
      codeLabel: '05',
      titleEn: '05. Official All-Clear & Call 911',
      titleAr: '٠٥. الإعلان الرسمي بزوال الخطر والاتصال بـ 911',
      shortTabEn: '05. All-Clear & 911',
      shortTabAr: '٠٥. زوال الخطر والاتصال بـ 911',
      summaryEn:
        'Leave your safe room only after official confirmation, never touch fallen debris, keep roads clear, and call 911 in Riyadh for any hazard.',
      summaryAr:
        'لا تغادر الغرفة الآمنة إلا بعد التأكيد الرسمي، ولا تلمس أي أجسام متساقطة، وتواصل مع 911 في الرياض عند أي خطر.',
      mediaType: 'image',
      mediaSrc: '/images/All_Clear_911_Riyadh.jpeg',
      visualCaptionEn: '05. Wait for Official All-Clear & Report Any Danger to 911',
      visualCaptionAr: '٠٥. انتظار الإشعار الرسمي لزوال الخطر والإبلاغ عبر 911',
      mediaAltEn: 'Wait for official All-Clear confirmation and call 911 in Riyadh if danger is spotted',
      mediaAltAr: 'انتظار إشعار زوال الخطر الرسمي والاتصال بالرقم 911 في الرياض',
      badgePillClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      accentBorderClass: 'border-[#10B981]',
      buttonGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      completeBtnEn: 'Complete Stage 5 - Finish Awareness Guide ✓',
      completeBtnAr: 'إتمام المرحلة ٥ - إنهاء دليل التوعية ✓',
      headerIcon: <PhoneCall className="w-6 h-6 text-[#059669]" aria-hidden="true" />,
      headerIconBoxClass: 'bg-emerald-50 border-emerald-200',
      summaryCards: [
        {
          icon: <ShieldCheck className="w-6 h-6 text-[#059669]" />,
          bgClass: 'bg-emerald-50/90 border-2 border-emerald-200',
          iconBorderClass: 'border-emerald-200',
          titleEn: '1. Official All-Clear',
          titleAr: '١. الإعلان الرسمي فقط',
          descEn: 'Leave your safe room only after official confirmation.',
          descAr: 'لا تغادر الغرفة الآمنة إلا بعد التأكيد الرسمي بزوال الخطر.',
        },
        {
          icon: <AlertTriangle className="w-6 h-6 text-[#D97706]" />,
          bgClass: 'bg-amber-50/90 border-2 border-amber-200',
          iconBorderClass: 'border-amber-200',
          titleEn: '2. Never Touch Debris',
          titleAr: '٢. عدم لمس أي أجسام',
          descEn: 'Stay far away from any fallen or unknown objects.',
          descAr: 'ابتعد تماماً عن أي بقايا متساقطة أو أجسام غريبة ولا تلمسها.',
        },
        {
          icon: <PhoneCall className="w-6 h-6 text-[#0F4C81]" />,
          bgClass: 'bg-sky-50/90 border-2 border-sky-200',
          iconBorderClass: 'border-sky-200',
          titleEn: '3. Call 911 in Riyadh',
          titleAr: '٣. اتصل بـ 911 في الرياض',
          descEn: 'Report any danger or suspicious object immediately.',
          descAr: 'أبلغ فوراً عن أي خطر أو جسم مشبوه عبر رقم الطوارئ الموحد.',
        },
      ],
      points: [
        {
          icon: <ShieldCheck className="w-5 h-5 text-[#059669]" />,
          iconBgClass: 'bg-emerald-50 border-emerald-200',
          titleEn: 'Wait for Official Confirmation',
          titleAr: 'انتظار التأكيد الرسمي',
          descEn:
            'Leave your safe room only after the official All-Clear signal from the National Early Warning Platform or Saudi Civil Defense.',
          descAr:
            'لا تغادر الغرفة الآمنة إلا بعد صدور إشعار زوال الخطر الرسمي من المنصة الوطنية للإنذار المبكر أو الدفاع المدني.',
        },
        {
          icon: <AlertTriangle className="w-5 h-5 text-[#D97706]" />,
          iconBgClass: 'bg-amber-50 border-amber-200',
          titleEn: 'Never Touch Unknown Objects',
          titleAr: 'عدم لمس الأجسام الغريبة',
          descEn:
            'If you see fallen fragments, metal debris, or strange objects outside, stay far away and never touch them.',
          descAr:
            'إذا رأيت أي بقايا متساقطة أو قطعاً معدنية أو أجساماً مجهولة في الخارج، ابتعد عنها فوراً ولا تلمسها.',
        },
        {
          icon: <Ban className="w-5 h-5 text-[#EF4444]" />,
          iconBgClass: 'bg-red-50 border-red-200',
          titleEn: 'Avoid Crowding Incident Sites',
          titleAr: 'تجنب التجمهر في المواقع',
          descEn:
            'Keep roads and neighborhoods clear so Civil Defense and emergency vehicles can pass easily.',
          descAr:
            'اترك الطرق والأحياء مفتوحة ليتمكن رجال الدفاع المدني وسيارات الطوارئ من الوصول بسهولة.',
        },
        {
          icon: <PhoneCall className="w-5 h-5 text-[#0F4C81]" />,
          iconBgClass: 'bg-sky-50 border-sky-200',
          titleEn: 'Call 911 in Riyadh',
          titleAr: 'الاتصال بـ 911 في الرياض',
          descEn:
            'If you spot any danger, damage, or suspicious object, tell an adult immediately and report it to 911 (Riyadh Unified Emergency Number).',
          descAr:
            'عند ملاحظة أي خطر أو ضرر أو جسم مشبوه، أخبر شخصاً بالغاً فوراً وتواصل مع الرقم الموحد 911.',
        },
      ],
    },
  ];

  const activeStage = STAGES[currentStageIndex];

  const handleCompleteCurrentStage = () => {
    setCompletedStages((prev) => {
      const next = [...prev];
      next[currentStageIndex] = true;
      if (currentStageIndex === 4) {
        return [true, true, true, true, true];
      }
      return next;
    });

    if (currentStageIndex < 4) {
      setCurrentStageIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleSelectStageTab = (index: number) => {
    if (isCompleted) {
      setIsCompleted(false);
    }
    setCurrentStageIndex(index);
  };

  const handleRestartAwareness = () => {
    setCompletedStages([false, false, false, false, false]);
    setCurrentStageIndex(0);
    setIsCompleted(false);
    if (sirenVideoRef.current) {
      sirenVideoRef.current.currentTime = 0;
      sirenVideoRef.current.play().catch(() => {});
    }
  };

  const handleExitGuide = () => {
    if (sirenVideoRef.current) {
      sirenVideoRef.current.pause();
      sirenVideoRef.current.muted = true;
      sirenVideoRef.current.currentTime = 0;
    }
    onCloseSimulation();
  };

  const applyVolumePreset = (presetPercent: number) => {
    if (presetPercent === 0) {
      setIsMuted(true);
      setVolumePercent(0);
    } else {
      setIsMuted(false);
      setVolumePercent(presetPercent);
    }
  };

  const enforceSilentStageVideo = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const vid = e.currentTarget;
    if (!vid.muted || vid.volume !== 0) {
      vid.muted = true;
      vid.volume = 0;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        isAr
          ? 'محاكاة التوعية بالسلامة في المنزل والخارج من ٥ مراحل'
          : '5-Stage Home & Outdoors Safety Awareness Simulation'
      }
      data-testid="home-awareness-simulation-overlay"
      className={`fixed inset-0 z-50 overflow-y-auto bg-[#FAF8F5] text-slate-900 ${
        isCompleted
          ? 'ring-4 ring-inset ring-[#10B981]'
          : 'ring-4 ring-inset ring-[#0F4C81]/80'
      }`}
    >
      {/* Ambient Calm Awareness Background Soft Wash */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: isCompleted
            ? 'linear-gradient(180deg, rgba(236, 253, 245, 0.92) 0%, rgba(250, 248, 245, 0.96) 100%)'
            : 'linear-gradient(180deg, rgba(240, 249, 255, 0.88) 0%, rgba(240, 253, 250, 0.94) 100%)',
        }}
      />

      {/* Foreground Single-Page Simulation Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 py-4 space-y-4">
        {/* TOP BAR: School Identity + Awareness Mode Badge (NO TIMERS) + Controls */}
        <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-3.5 sm:px-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          {/* Left: Official Logos & Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <img
                src="/images/moe.png"
                alt="MoE"
                referrerPolicy="no-referrer"
                className="h-9 w-9 object-contain"
              />
              <img
                src="/images/ataa_logoo.png"
                alt="Ataa"
                referrerPolicy="no-referrer"
                className="h-9 w-9 object-contain"
              />
              <img
                src="/images/meis_logoo.png"
                alt="MEIS AlMuruj"
                referrerPolicy="no-referrer"
                className="h-9 w-9 object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xs sm:text-sm font-extrabold text-slate-900">
                  {isAr
                    ? 'مدارس الشرق الأوسط العالمية – المروج | التوعية بالسلامة في المنزل والخارج'
                    : 'MEIS AlMuruj — Home & Outdoors Safety Awareness'}
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#0F4C81]">
                {isAr
                  ? 'دليل الطوارئ خارج أوقات المدرسة · أكمل المراحل الخمس للتوعية'
                  : 'Outside-School Emergency Guide • Complete All 5 Safety Stages'}
              </div>
            </div>
          </div>

          {/* Center: Calm Self-Paced Awareness Badge (Timers Completely Removed) */}
          <div
            data-testid="awareness-mode-badge"
            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#0F4C81]/10 to-[#0D9488]/10 border border-[#0D9488]/30 flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-extrabold text-[#0F4C81] whitespace-nowrap">
              {isAr
                ? 'وضع التوعية • دليل إرشادي'
                : 'Awareness Mode • Self-Paced Guide'}
            </span>
          </div>

          {/* Right: Language Toggle & Exit Guide Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={handleExitGuide}
              data-testid="exit-awareness-guide-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
              <span>{isAr ? 'إنهاء والعودة' : 'Exit Guide'}</span>
            </button>
          </div>
        </div>

        {/* 5-STAGE STEPPER BAR (0/5 to 5/5 Progress without timers) */}
        <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-3 sm:p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
            <span className="text-xs font-extrabold text-slate-800">
              {isCompleted
                ? isAr
                  ? '✅ اكتملت جميع مراحل التوعية الخمس بنجاح!'
                  : '✅ All 5 Awareness Stages Completed!'
                : isAr
                ? `المرحلة الحالية: ${currentStageIndex + 1} من 5 — (${activeStage.titleAr})`
                : `Current Stage: ${currentStageIndex + 1} of 5 — (${activeStage.titleEn})`}
            </span>
            <span dir="ltr" className="font-mono text-xs font-extrabold text-[#0F4C81]">
              {completedCount} / 5 ({progressPercent}%)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {STAGES.map((stage, idx) => {
              const isStageDone = completedStages[idx];
              const isCurrent = !isCompleted && idx === currentStageIndex;
              return (
                <button
                  key={stage.stageNumber}
                  type="button"
                  onClick={() => handleSelectStageTab(idx)}
                  data-testid={`home-stage-step-tab-${stage.stageNumber}`}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl border text-start transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-sky-50/90 border-2 border-[#0F4C81] shadow-xs'
                      : isStageDone
                      ? 'bg-emerald-50/70 border border-emerald-300'
                      : 'bg-slate-50/80 border border-slate-200/80 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-extrabold shrink-0 ${
                        isStageDone
                          ? 'bg-[#10B981] text-white'
                          : isCurrent
                          ? 'bg-[#0F4C81] text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isStageDone ? '✓' : stage.codeLabel}
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {isAr ? stage.shortTabAr : stage.shortTabEn}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* COMPLETION SUMMARY BANNER (Shown when all 5 awareness stages are finished) */}
        {isCompleted && (
          <div
            data-testid="home-awareness-completion-card"
            className="bg-white border-2 border-[#10B981] rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(16,185,129,0.2)] space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-14 h-14 rounded-2xl bg-[#10B981] flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/25">
                  <ShieldCheck className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="text-xs font-extrabold text-[#059669]">
                    {isAr
                      ? 'الحالة: اكتملت مراحل التوعية الخمس بنجاح'
                      : 'STATUS: ALL 5 STAGES REVIEWED · AWARENESS GUIDE COMPLETED'}
                  </div>
                  <h2
                    dir="ltr"
                    className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 text-start"
                  >
                    Awareness Guide Completed. All 5 home & outdoors safety stages verified.
                  </h2>
                  <p
                    dir="rtl"
                    className="text-lg sm:text-xl font-extrabold text-[#059669] text-start"
                    style={{ fontFamily: 'var(--font-ar)' }}
                  >
                    اكتمل دليل التوعية للسلامة في المنزل والخارج بنجاح. نتمنى لكم ولأسركم السلامة الدائمة.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleRestartAwareness}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-sm font-bold text-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isAr ? 'إعادة الدليل من المرحلة ١' : 'Restart Awareness Guide'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleExitGuide}
                  data-testid="return-to-portal-btn"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white text-sm font-extrabold shadow-md shadow-emerald-500/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isAr ? 'العودة إلى البوابة' : 'Return to Portal'}
                  </span>
                </button>
              </div>
            </div>

            {/* 5-Stage Completed Summary Grid (No Timers) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-4 border-t border-slate-100">
              {STAGES.map((st) => (
                <div
                  key={st.stageNumber}
                  className="p-3.5 rounded-2xl bg-[#ECFDF5] border border-emerald-200"
                >
                  <div className="text-[11px] font-bold text-slate-700 truncate">
                    {isAr ? st.shortTabAr : st.shortTabEn}
                  </div>
                  <div className="mt-1 text-xs font-extrabold text-[#059669]">
                    ✓ {isAr ? 'مكتمل' : 'Reviewed'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MAIN SINGLE-PAGE STAGE VIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT SIDE (7 COLS): BIG STAGE-SPECIFIC MEDIA SHOWCASE */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              className={`bg-white rounded-3xl p-4 sm:p-5 border-2 ${activeStage.accentBorderClass} shadow-md flex-1 flex flex-col justify-start gap-4`}
            >
              <div className="space-y-3.5 flex flex-col">
                {/* Clean Media Frame - No overlay text on top of video/poster */}
                <div className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 aspect-[16/9] w-full shadow-inner">
                  {activeStage.mediaType === 'video' ? (
                    <video
                      key={`home-stage-video-${activeStage.stageNumber}`}
                      ref={stageMutedVideoRef}
                      src={activeStage.mediaSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      disablePictureInPicture
                      controlsList="nodownload nofullscreen noremoteplayback"
                      onVolumeChange={enforceSilentStageVideo}
                      onPlay={enforceSilentStageVideo}
                      data-testid={`home-stage${activeStage.stageNumber}-muted-video`}
                      className="w-full h-full object-cover pointer-events-none select-none"
                    />
                  ) : imgFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F4C81] via-[#0F172A] to-[#0D9488] text-white gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center">
                        {activeStage.headerIcon}
                      </div>
                      <div className="font-display text-lg sm:text-xl font-extrabold max-w-lg text-balance">
                        {isAr ? activeStage.visualCaptionAr : activeStage.visualCaptionEn}
                      </div>
                      <div className="text-xs sm:text-sm text-sky-100 max-w-md">
                        {isAr ? activeStage.summaryAr : activeStage.summaryEn}
                      </div>
                    </div>
                  ) : (
                    <img
                      key={`home-stage-img-${activeStage.stageNumber}`}
                      src={activeStage.mediaSrc}
                      alt={isAr ? activeStage.mediaAltAr : activeStage.mediaAltEn}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      data-testid={`home-stage${activeStage.stageNumber}-poster-img`}
                      className="w-full h-full object-contain bg-slate-950"
                    />
                  )}
                </div>

                {/* Media Details Bar (Completely OUTSIDE Media Frame) */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-extrabold border ${activeStage.badgePillClass}`}
                    >
                      {isAr
                        ? `المرحلة ${activeStage.stageNumber} من ٥ · العرض المرئي`
                        : `STAGE ${activeStage.stageNumber} OF 5 · VISUAL GUIDE`}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {isAr ? activeStage.visualCaptionAr : activeStage.visualCaptionEn}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeStage.mediaType === 'video' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold">
                        <Lock className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                        <VolumeX className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                        <span>{isAr ? 'فيديو صامت مستمر' : 'Continuous Loop · Muted'}</span>
                      </span>
                    )}
                    <span
                      dir="ltr"
                      className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 font-mono text-[11px]"
                    >
                      {activeStage.mediaSrc}
                    </span>
                  </div>
                </div>

                {/* Left Bottom Quick-Summary Cards (2 cards on Stage 2, 3 cards on Stages 1, 3, 4, 5) */}
                <div
                  className={`grid grid-cols-1 ${
                    activeStage.summaryCards.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                  } gap-3.5 pt-1`}
                >
                  {activeStage.summaryCards.map((card, idx) => (
                    <div
                      key={idx}
                      className={`p-4 sm:p-5 rounded-2xl ${card.bgClass} flex flex-col justify-between gap-2.5 shadow-xs`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl bg-white border ${card.iconBorderClass} flex items-center justify-center shrink-0`}
                      >
                        {card.icon}
                      </div>
                      <div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-900">
                          {isAr ? card.titleAr : card.titleEn}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-700 font-medium mt-1 leading-snug">
                          {isAr ? card.descAr : card.descEn}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (5 COLS):
              - RIGHT SIDE UP: 4 Action Points + Navigation Buttons
              - RIGHT SIDE DOWN: Continuous Siren Video 1.mp4 + Volume Mixer */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {/* RIGHT SIDE UP */}
            <div
              data-testid="home-stage-instructions-card"
              className={`bg-white rounded-3xl p-5 sm:p-6 border-2 ${activeStage.accentBorderClass} shadow-md flex-1 flex flex-col justify-between gap-4`}
            >
              <div>
                <div className="flex items-start gap-3.5 mb-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${activeStage.headerIconBoxClass}`}
                  >
                    {activeStage.headerIcon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-extrabold text-slate-500">
                        {isAr
                          ? `المرحلة ${activeStage.stageNumber} من ٥`
                          : `STAGE 0${activeStage.stageNumber} OF 05`}
                      </span>
                      {completedStages[currentStageIndex] && (
                        <span className="text-xs font-mono font-extrabold text-[#059669]">
                          ✓ {isAr ? 'تمت المراجعة' : 'Reviewed'}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                      {isAr ? activeStage.titleAr : activeStage.titleEn}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {isAr ? activeStage.summaryAr : activeStage.summaryEn}
                    </p>
                  </div>
                </div>

                {/* 4 Action Checklist Points */}
                <div className="space-y-2.5">
                  {activeStage.points.map((pt, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-slate-200/90"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${pt.iconBgClass}`}
                      >
                        {pt.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                          {isAr ? pt.titleAr : pt.titleEn}
                        </div>
                        <div className="text-xs text-slate-600 leading-relaxed mt-0.5">
                          {isAr ? pt.descAr : pt.descEn}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Back & Complete Stage Buttons */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap sm:flex-nowrap items-center gap-2">
                {currentStageIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStageIndex((prev) => Math.max(0, prev - 1))}
                    data-testid="home-prev-stage-btn"
                    className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-extrabold text-slate-700 transition-colors shrink-0 cursor-pointer"
                  >
                    {isAr ? 'السابق' : 'Back'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCompleteCurrentStage}
                  data-testid="home-complete-stage-btn"
                  className="w-full flex-1 py-3 px-3.5 sm:px-4 rounded-2xl font-display text-xs sm:text-sm font-extrabold text-white shadow-md transition-all hover:brightness-105 flex items-center justify-center gap-2 min-w-0 cursor-pointer text-center"
                  style={{
                    background: activeStage.buttonGradient,
                  }}
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {isAr ? activeStage.completeBtnAr : activeStage.completeBtnEn}
                  </span>
                  {activeStage.stageNumber < 5 &&
                    (isAr ? (
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ))}
                </button>
              </div>
            </div>

            {/* RIGHT SIDE DOWN: Continuously Playing "Siren Video 1.mp4" + Volume Mixer */}
            <div
              data-testid="home-siren-audio-controller"
              className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-[#0F4C81] shadow-md space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#0F4C81] flex items-center justify-center shrink-0">
                    <Siren className="w-4 h-4 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {isAr
                        ? 'بث صافرة الإنذار المستمر (Siren Video 1.mp4)'
                        : 'Continuous Live Siren Video (Siren Video 1.mp4)'}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {isAr
                        ? 'يعمل باستمرار أثناء التنقل بين مراحل التوعية الخمس'
                        : 'Plays continuously across all 5 awareness stages'}
                    </div>
                  </div>
                </div>

                <span
                  dir="ltr"
                  className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-[#0F4C81] font-mono text-[11px] font-bold"
                >
                  {isMuted ? '0%' : `${volumePercent}%`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
                <div className="sm:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-[#0F4C81] bg-slate-950 aspect-video shadow-xs">
                    <video
                      ref={sirenVideoRef}
                      src="/videos/Siren Video 1.mp4"
                      poster="/images/Home_Safe_Room.jpeg"
                      autoPlay
                      loop
                      playsInline
                      controls
                      data-testid="home-live-siren-video-player"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Volume Slider & Presets */}
                <div className="sm:col-span-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="home-siren-volume-slider"
                      className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800"
                    >
                      {isMuted || volumePercent === 0 ? (
                        <VolumeX className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-[#0F4C81]" aria-hidden="true" />
                      )}
                      <span>{isAr ? 'مستوى صوت الإنذار' : 'Siren Audio Volume'}</span>
                    </label>
                  </div>

                  <input
                    id="home-siren-volume-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volumePercent}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setVolumePercent(val);
                      setIsMuted(val === 0);
                    }}
                    aria-label={
                      isAr
                        ? 'شريط التحكم بمستوى صوت صافرة الإنذار'
                        : 'Siren Audio Volume Slider'
                    }
                    className="w-full accent-[#0F4C81] cursor-pointer"
                  />

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyVolumePreset(100)}
                      className={`px-2 py-1.5 rounded-xl text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        !isMuted && volumePercent === 100
                          ? 'bg-[#0F4C81] text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isAr ? '100% كامل' : '100% Full'}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyVolumePreset(50)}
                      className={`px-2 py-1.5 rounded-xl text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        !isMuted && volumePercent === 50
                          ? 'bg-[#0F4C81] text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isAr ? '50% متوسط' : '50% Medium'}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyVolumePreset(20)}
                      className={`px-2 py-1.5 rounded-xl text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        !isMuted && volumePercent === 20
                          ? 'bg-[#0F4C81] text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isAr ? '20% صوت المعلم' : '20% Teacher Voice'}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyVolumePreset(0)}
                      className={`px-2 py-1.5 rounded-xl text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        isMuted || volumePercent === 0
                          ? 'bg-[#EF4444] text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isAr ? 'كتم 🔇' : 'Mute 🔇'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
