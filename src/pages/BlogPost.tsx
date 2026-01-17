import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft, User, Share2, Facebook, Twitter, Linkedin, Copy, Tag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";

interface BlogPost {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  category: string;
  categoryAr: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  authorImage: string;
  authorBio: string;
  authorBioAr: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Top 10 Turkish Products in High Demand Globally",
    titleAr: "أفضل 10 منتجات تركية مطلوبة عالمياً",
    excerpt: "Discover the most sought-after Turkish products in international markets, from premium textiles to world-renowned marble and beyond.",
    excerptAr: "اكتشف أكثر المنتجات التركية طلباً في الأسواق الدولية، من المنسوجات الفاخرة إلى الرخام العالمي وأكثر.",
    content: `Turkey has established itself as a powerhouse in global trade, offering a diverse range of high-quality products that are in constant demand worldwide. Let's explore the top 10 Turkish products that have captured international markets.

## 1. Textiles and Apparel

Turkey is the world's 6th largest textile exporter. Turkish cotton is renowned for its superior quality, and brands worldwide source their fabrics from Turkish manufacturers. From luxury bedding to fast fashion, Turkish textiles offer the perfect balance of quality and value.

## 2. Marble and Natural Stone

Turkish marble, particularly from regions like Afyon and Bilecik, is prized for its unique veining and durability. Major construction projects around the world specify Turkish marble for its aesthetic appeal and quality.

## 3. Automotive Parts

Turkey has become a major hub for automotive manufacturing, with leading global brands operating production facilities. Turkish-made auto parts meet international quality standards and are exported worldwide.

## 4. Food Products

Turkish dried fruits, nuts, olive oil, and confectionery enjoy strong international demand. Products like Turkish Delight, hazelnuts, and dried figs are exported to over 180 countries.

## 5. Machinery and Equipment

Turkish machinery manufacturers have made significant strides in quality and innovation. From construction equipment to industrial machinery, Turkish products compete effectively in global markets.

## 6. Furniture

Turkish furniture combines traditional craftsmanship with modern design. The industry offers everything from luxury home furnishings to affordable ready-to-assemble options.

## 7. Chemicals and Plastics

The Turkish chemical industry serves both domestic and international markets, offering competitive pricing and consistent quality in plastics, detergents, and industrial chemicals.

## 8. Steel and Metal Products

Turkey is one of the world's largest steel producers, with significant exports to Europe, the Middle East, and North Africa.

## 9. Ceramics and Tiles

Turkish ceramic tiles are known for their durability and design variety. Major international hotel chains and construction companies prefer Turkish ceramics.

## 10. Jewelry and Accessories

Istanbul's Grand Bazaar is legendary, and Turkish jewelry craftsmanship continues to attract buyers worldwide with its intricate gold and silver work.

## Why Source from Turkey?

- **Strategic Location**: Bridge between Europe and Asia
- **Competitive Pricing**: Lower production costs than EU
- **Quality Standards**: EU-compliant manufacturing
- **Skilled Workforce**: Strong technical education system
- **Free Trade Agreements**: Access to multiple markets

Contact Zoony Trading for expert assistance in sourcing any of these products from verified Turkish suppliers.`,
    contentAr: `أثبتت تركيا نفسها كقوة كبرى في التجارة العالمية، حيث تقدم مجموعة متنوعة من المنتجات عالية الجودة المطلوبة باستمرار في جميع أنحاء العالم. دعونا نستكشف أفضل 10 منتجات تركية استحوذت على الأسواق الدولية.

## 1. المنسوجات والملابس

تركيا هي سادس أكبر مصدر للمنسوجات في العالم. يشتهر القطن التركي بجودته الفائقة، وتستورد العلامات التجارية العالمية أقمشتها من المصنعين الأتراك. من الفراش الفاخر إلى الأزياء السريعة، توفر المنسوجات التركية التوازن المثالي بين الجودة والقيمة.

## 2. الرخام والحجر الطبيعي

يحظى الرخام التركي، وخاصة من مناطق مثل أفيون وبيليجيك، بتقدير كبير لتعرقاته الفريدة ومتانته. تحدد مشاريع البناء الكبرى حول العالم الرخام التركي لجاذبيته الجمالية وجودته.

## 3. قطع غيار السيارات

أصبحت تركيا مركزاً رئيسياً لتصنيع السيارات، حيث تدير العلامات التجارية العالمية الرائدة مرافق إنتاج فيها. تلبي قطع غيار السيارات التركية معايير الجودة الدولية ويتم تصديرها في جميع أنحاء العالم.

## 4. المنتجات الغذائية

تتمتع الفواكه المجففة والمكسرات وزيت الزيتون والحلويات التركية بطلب دولي قوي. يتم تصدير منتجات مثل الراحة التركية والبندق والتين المجفف إلى أكثر من 180 دولة.

## 5. الآلات والمعدات

حقق مصنعو الآلات الأتراك تقدماً كبيراً في الجودة والابتكار. من معدات البناء إلى الآلات الصناعية، تتنافس المنتجات التركية بفعالية في الأسواق العالمية.

## 6. الأثاث

يجمع الأثاث التركي بين الحرفية التقليدية والتصميم الحديث. تقدم الصناعة كل شيء من المفروشات المنزلية الفاخرة إلى خيارات التجميع الجاهزة بأسعار معقولة.

## 7. الكيماويات والبلاستيك

تخدم صناعة الكيماويات التركية الأسواق المحلية والدولية، وتقدم أسعاراً تنافسية وجودة ثابتة في البلاستيك والمنظفات والكيماويات الصناعية.

## 8. الصلب والمنتجات المعدنية

تعد تركيا واحدة من أكبر منتجي الصلب في العالم، مع صادرات كبيرة إلى أوروبا والشرق الأوسط وشمال أفريقيا.

## 9. السيراميك والبلاط

تشتهر بلاط السيراميك التركي بمتانته وتنوع تصميمه. تفضل سلاسل الفنادق الدولية الكبرى وشركات البناء السيراميك التركي.

## 10. المجوهرات والإكسسوارات

البازار الكبير في إسطنبول أسطوري، وتستمر حرفية المجوهرات التركية في جذب المشترين في جميع أنحاء العالم بأعمالها المعقدة من الذهب والفضة.

## لماذا التوريد من تركيا؟

- **الموقع الاستراتيجي**: جسر بين أوروبا وآسيا
- **الأسعار التنافسية**: تكاليف إنتاج أقل من الاتحاد الأوروبي
- **معايير الجودة**: تصنيع متوافق مع الاتحاد الأوروبي
- **القوى العاملة الماهرة**: نظام تعليم تقني قوي
- **اتفاقيات التجارة الحرة**: الوصول إلى أسواق متعددة

تواصل مع زوني للتجارة للحصول على مساعدة خبيرة في توريد أي من هذه المنتجات من الموردين الأتراك الموثوقين.`,
    category: "Turkish Trade",
    categoryAr: "التجارة التركية",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200",
    date: "2024-01-15",
    readTime: "5 min",
    author: "Ahmed Hassan",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    authorBio: "Senior Trade Analyst at Zoony Trading with 10+ years of experience in Turkish exports.",
    authorBioAr: "محلل تجاري أول في زوني للتجارة مع أكثر من 10 سنوات من الخبرة في الصادرات التركية."
  },
  {
    id: "2",
    title: "How to Verify Turkish Suppliers: A Complete Guide",
    titleAr: "كيفية التحقق من الموردين الأتراك: دليل شامل",
    excerpt: "Learn the essential steps to verify and evaluate Turkish suppliers before placing your first order. Avoid scams and find reliable partners.",
    excerptAr: "تعلم الخطوات الأساسية للتحقق وتقييم الموردين الأتراك قبل إجراء طلبك الأول. تجنب الاحتيال واعثر على شركاء موثوقين.",
    content: `Finding reliable suppliers is crucial for successful international trade. This comprehensive guide will walk you through the essential steps to verify Turkish suppliers and protect your business.

## Why Verification Matters

In international trade, working with unverified suppliers can lead to:
- Financial losses from fraud
- Poor quality products
- Delayed deliveries
- Legal complications
- Damaged business reputation

## Step 1: Check Official Registration

Every legitimate Turkish company must be registered with:
- **Turkish Trade Registry**: Verify their registration number
- **Chamber of Commerce**: Check membership status
- **Tax Office**: Confirm their tax identification number

You can request these documents directly or use official verification services.

## Step 2: Request Company Documents

Ask for:
- Trade registry extract (Ticaret Sicil Gazetesi)
- Tax registration certificate
- Activity certificate from Chamber of Commerce
- ISO certifications (if applicable)
- Previous export documents

## Step 3: Physical Verification

Consider:
- **Factory visits**: Nothing beats seeing operations firsthand
- **Third-party inspections**: Companies like SGS, Bureau Veritas
- **Video calls**: Tour the facility virtually
- **Local representatives**: Use trusted agents in Turkey

## Step 4: Financial Due Diligence

Check:
- Bank references
- Credit reports from Turkish credit bureaus
- Payment history with other buyers
- Financial statements (for larger deals)

## Step 5: Sample Orders

Before placing large orders:
- Request product samples
- Test quality thoroughly
- Check packaging and labeling
- Verify lead times are accurate

## Step 6: Reference Checks

Ask suppliers for:
- Client references in your region
- Export history documentation
- Case studies of similar projects

Contact these references directly to verify claims.

## Step 7: Contractual Protection

Ensure your contracts include:
- Quality specifications and standards
- Inspection rights
- Payment terms and conditions
- Dispute resolution mechanisms
- Penalty clauses for non-compliance

## Red Flags to Watch For

Be cautious if:
- They can't provide official documents
- Prices seem too good to be true
- They pressure you to pay quickly
- Communication is inconsistent
- They refuse factory visits or video calls
- No verifiable track record

## How Zoony Trading Helps

Our supplier verification service includes:
- Complete background checks
- Factory audits
- Quality certifications verification
- Credit and financial checks
- Ongoing supplier monitoring

Don't take risks with your supply chain. Let our experts verify suppliers before you commit.`,
    contentAr: `إيجاد موردين موثوقين أمر حاسم للتجارة الدولية الناجحة. سيرشدك هذا الدليل الشامل عبر الخطوات الأساسية للتحقق من الموردين الأتراك وحماية عملك.

## لماذا التحقق مهم

في التجارة الدولية، العمل مع موردين غير موثقين يمكن أن يؤدي إلى:
- خسائر مالية من الاحتيال
- منتجات رديئة الجودة
- تأخر التسليم
- مضاعفات قانونية
- الإضرار بسمعة العمل

## الخطوة 1: التحقق من التسجيل الرسمي

كل شركة تركية شرعية يجب أن تكون مسجلة لدى:
- **السجل التجاري التركي**: تحقق من رقم تسجيلهم
- **غرفة التجارة**: تحقق من حالة العضوية
- **مكتب الضرائب**: تأكد من رقم التعريف الضريبي

يمكنك طلب هذه الوثائق مباشرة أو استخدام خدمات التحقق الرسمية.

## الخطوة 2: طلب وثائق الشركة

اطلب:
- مستخرج السجل التجاري (Ticaret Sicil Gazetesi)
- شهادة التسجيل الضريبي
- شهادة النشاط من غرفة التجارة
- شهادات الأيزو (إن وجدت)
- وثائق التصدير السابقة

## الخطوة 3: التحقق المادي

فكر في:
- **زيارات المصنع**: لا شيء يضاهي رؤية العمليات مباشرة
- **عمليات تفتيش الطرف الثالث**: شركات مثل SGS، Bureau Veritas
- **مكالمات الفيديو**: قم بجولة في المنشأة افتراضياً
- **الممثلون المحليون**: استخدم وكلاء موثوقين في تركيا

## الخطوة 4: العناية الواجبة المالية

تحقق من:
- المراجع البنكية
- تقارير الائتمان من مكاتب الائتمان التركية
- تاريخ الدفع مع مشترين آخرين
- البيانات المالية (للصفقات الكبيرة)

## الخطوة 5: طلبات العينات

قبل تقديم طلبات كبيرة:
- اطلب عينات المنتج
- اختبر الجودة جيداً
- تحقق من التعبئة والتغليف
- تحقق من دقة أوقات التسليم

## الخطوة 6: فحص المراجع

اطلب من الموردين:
- مراجع العملاء في منطقتك
- وثائق تاريخ التصدير
- دراسات حالة لمشاريع مماثلة

اتصل بهذه المراجع مباشرة للتحقق من الادعاءات.

## الخطوة 7: الحماية التعاقدية

تأكد من أن عقودك تتضمن:
- مواصفات ومعايير الجودة
- حقوق التفتيش
- شروط وأحكام الدفع
- آليات حل النزاعات
- بنود العقوبة لعدم الامتثال

## علامات تحذيرية يجب الانتباه لها

كن حذراً إذا:
- لا يستطيعون تقديم الوثائق الرسمية
- الأسعار تبدو جيدة جداً لدرجة لا تصدق
- يضغطون عليك للدفع بسرعة
- التواصل غير منتظم
- يرفضون زيارات المصنع أو مكالمات الفيديو
- لا يوجد سجل أداء يمكن التحقق منه

## كيف تساعد زوني للتجارة

تشمل خدمة التحقق من الموردين لدينا:
- فحوصات خلفية كاملة
- تدقيق المصانع
- التحقق من شهادات الجودة
- فحوصات الائتمان والمالية
- مراقبة الموردين المستمرة

لا تخاطر بسلسلة التوريد الخاصة بك. دع خبرائنا يتحققون من الموردين قبل الالتزام.`,
    category: "Sourcing Tips",
    categoryAr: "نصائح التوريد",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200",
    date: "2024-01-10",
    readTime: "8 min",
    author: "Sarah Ahmed",
    authorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    authorBio: "Procurement Specialist with expertise in supplier verification and quality assurance.",
    authorBioAr: "متخصصة في المشتريات مع خبرة في التحقق من الموردين وضمان الجودة."
  },
  {
    id: "3",
    title: "Understanding Incoterms: FOB vs CIF Explained",
    titleAr: "فهم شروط التجارة الدولية: شرح FOB مقابل CIF",
    excerpt: "A comprehensive breakdown of international shipping terms and how they affect your bottom line when importing from Turkey.",
    excerptAr: "تحليل شامل لمصطلحات الشحن الدولي وكيف تؤثر على أرباحك عند الاستيراد من تركيا.",
    content: `Understanding Incoterms is essential for anyone involved in international trade. This guide explains the key differences between FOB and CIF, two of the most commonly used shipping terms.

## What Are Incoterms?

Incoterms (International Commercial Terms) are standardized trade terms published by the International Chamber of Commerce. They define:
- Who pays for what
- When risk transfers from seller to buyer
- Who is responsible for insurance and shipping

## FOB (Free On Board)

### Definition
The seller delivers goods on board the vessel at the named port of shipment.

### Seller's Responsibilities
- Transport goods to the port
- Load goods onto the vessel
- Export customs clearance
- Provide shipping documents

### Buyer's Responsibilities
- Arrange and pay for ocean freight
- Marine insurance (optional but recommended)
- Import customs clearance
- Delivery to final destination

### When to Use FOB
- You have preferred shipping partners
- You want control over shipping costs
- You're shipping regularly and have volume discounts
- You're experienced in logistics

## CIF (Cost, Insurance, and Freight)

### Definition
The seller delivers goods to the destination port and pays for freight and insurance.

### Seller's Responsibilities
- Everything in FOB, plus:
- Ocean freight to destination port
- Marine insurance (minimum coverage)
- Provide all shipping documents

### Buyer's Responsibilities
- Import customs clearance
- Port handling at destination
- Delivery to final destination
- Additional insurance if needed

### When to Use CIF
- You're new to importing
- You want simpler logistics
- The seller has better freight rates
- You prefer a single point of contact

## FOB vs CIF: Key Differences

| Aspect | FOB | CIF |
|--------|-----|-----|
| Freight Cost | Buyer pays | Seller pays |
| Insurance | Buyer arranges | Seller provides minimum |
| Risk Transfer | When goods are on board | When goods are on board |
| Price | Usually lower | Higher (includes freight/insurance) |
| Control | More buyer control | Less buyer control |

## Cost Considerations

### Hidden Costs with CIF
- Seller may mark up freight costs
- Minimum insurance may not cover full value
- Less flexibility in choosing carriers

### Hidden Costs with FOB
- Need to arrange shipping yourself
- May not get volume discounts
- More coordination required

## Best Practices

1. **Compare total costs**: Don't just look at the unit price
2. **Understand insurance coverage**: CIF minimum may not be enough
3. **Consider your experience level**: CIF is simpler for beginners
4. **Evaluate supplier reliability**: Some sellers are better at logistics
5. **Check destination port requirements**: Some require specific terms

## Zoony Trading Recommendation

We typically recommend FOB for experienced importers who want control, and CIF for those new to Turkish imports. Contact us for personalized advice based on your specific situation.`,
    contentAr: `فهم شروط التجارة الدولية (Incoterms) ضروري لأي شخص يعمل في التجارة الدولية. يشرح هذا الدليل الاختلافات الرئيسية بين FOB و CIF، وهما من أكثر شروط الشحن استخداماً.

## ما هي شروط التجارة الدولية؟

شروط التجارة الدولية هي مصطلحات تجارية موحدة تنشرها غرفة التجارة الدولية. تحدد:
- من يدفع ماذا
- متى تنتقل المخاطر من البائع إلى المشتري
- من المسؤول عن التأمين والشحن

## FOB (التسليم على ظهر السفينة)

### التعريف
يسلم البائع البضائع على متن السفينة في ميناء الشحن المحدد.

### مسؤوليات البائع
- نقل البضائع إلى الميناء
- تحميل البضائع على السفينة
- التخليص الجمركي للتصدير
- تقديم وثائق الشحن

### مسؤوليات المشتري
- ترتيب ودفع الشحن البحري
- التأمين البحري (اختياري ولكن موصى به)
- التخليص الجمركي للاستيراد
- التسليم إلى الوجهة النهائية

### متى تستخدم FOB
- لديك شركاء شحن مفضلون
- تريد التحكم في تكاليف الشحن
- تشحن بانتظام ولديك خصومات حجم
- لديك خبرة في الخدمات اللوجستية

## CIF (التكلفة والتأمين والشحن)

### التعريف
يسلم البائع البضائع إلى ميناء الوجهة ويدفع الشحن والتأمين.

### مسؤوليات البائع
- كل شيء في FOB، بالإضافة إلى:
- الشحن البحري إلى ميناء الوجهة
- التأمين البحري (التغطية الدنيا)
- تقديم جميع وثائق الشحن

### مسؤوليات المشتري
- التخليص الجمركي للاستيراد
- مناولة الميناء في الوجهة
- التسليم إلى الوجهة النهائية
- تأمين إضافي إذا لزم الأمر

### متى تستخدم CIF
- أنت جديد في الاستيراد
- تريد خدمات لوجستية أبسط
- البائع لديه أسعار شحن أفضل
- تفضل نقطة اتصال واحدة

## FOB مقابل CIF: الاختلافات الرئيسية

| الجانب | FOB | CIF |
|--------|-----|-----|
| تكلفة الشحن | المشتري يدفع | البائع يدفع |
| التأمين | المشتري يرتب | البائع يوفر الحد الأدنى |
| نقل المخاطر | عندما تكون البضائع على متن السفينة | عندما تكون البضائع على متن السفينة |
| السعر | عادة أقل | أعلى (يشمل الشحن/التأمين) |
| التحكم | تحكم أكثر للمشتري | تحكم أقل للمشتري |

## اعتبارات التكلفة

### التكاليف الخفية مع CIF
- قد يرفع البائع تكاليف الشحن
- الحد الأدنى من التأمين قد لا يغطي القيمة الكاملة
- مرونة أقل في اختيار الناقلين

### التكاليف الخفية مع FOB
- تحتاج لترتيب الشحن بنفسك
- قد لا تحصل على خصومات الحجم
- مطلوب المزيد من التنسيق

## أفضل الممارسات

1. **قارن التكاليف الإجمالية**: لا تنظر فقط إلى سعر الوحدة
2. **افهم تغطية التأمين**: الحد الأدنى لـ CIF قد لا يكون كافياً
3. **ضع في اعتبارك مستوى خبرتك**: CIF أبسط للمبتدئين
4. **قيم موثوقية المورد**: بعض البائعين أفضل في الخدمات اللوجستية
5. **تحقق من متطلبات ميناء الوجهة**: بعضها يتطلب شروطاً محددة

## توصية زوني للتجارة

نوصي عادة بـ FOB للمستوردين ذوي الخبرة الذين يريدون التحكم، و CIF لأولئك الجدد في الاستيراد من تركيا. تواصل معنا للحصول على نصيحة شخصية بناءً على وضعك المحدد.`,
    category: "Logistics",
    categoryAr: "الخدمات اللوجستية",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1200",
    date: "2024-01-05",
    readTime: "6 min",
    author: "Omar Khalil",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    authorBio: "Logistics Manager with 15 years of experience in international shipping.",
    authorBioAr: "مدير لوجستي مع 15 عاماً من الخبرة في الشحن الدولي."
  },
  {
    id: "4",
    title: "Turkish Textile Industry: 2024 Market Overview",
    titleAr: "صناعة المنسوجات التركية: نظرة عامة على سوق 2024",
    excerpt: "Explore the current state of Turkey's textile industry, emerging trends, and opportunities for international buyers.",
    excerptAr: "استكشف الوضع الحالي لصناعة المنسوجات في تركيا والاتجاهات الناشئة والفرص للمشترين الدوليين.",
    content: `Turkey's textile industry continues to be a cornerstone of the country's export economy. This comprehensive overview examines the current state of the industry and opportunities for 2024.

## Industry Overview

Turkey is the 6th largest textile exporter globally, with the industry contributing approximately 10% of national exports. Key statistics:
- Annual exports: $12+ billion
- Employment: 500,000+ workers
- Major markets: EU (60%), USA (15%), Middle East (10%)

## Key Strengths

### 1. Geographic Advantage
Turkey's location provides quick access to major markets:
- 3-5 days to EU by truck
- 7-10 days to Middle East
- Proximity to raw material sources

### 2. Vertical Integration
Many Turkish manufacturers control the entire production chain:
- Spinning
- Weaving/knitting
- Dyeing and finishing
- Garment manufacturing

### 3. Quality Standards
Turkish textiles meet rigorous international standards:
- OEKO-TEX certified facilities
- GOTS certified organic products
- EU REACH compliance

## Emerging Trends

### Sustainability
- Recycled materials usage increasing
- Solar-powered manufacturing
- Water conservation technologies
- Organic cotton production growing

### Technology Integration
- Smart fabrics development
- Digital printing capabilities
- AI-powered quality control
- Industry 4.0 adoption

### Product Innovation
- Technical textiles expansion
- Medical textile growth
- Home textile diversification
- Athleisure focus

## Opportunities for Buyers

### Private Label Manufacturing
Turkish manufacturers excel at:
- Quick sample development
- Flexible MOQs
- Custom designs
- Brand compliance

### Sustainable Sourcing
Growing options for:
- Organic cotton products
- Recycled polyester fabrics
- Biodegradable materials
- Traceable supply chains

### Speed to Market
Compared to Asian suppliers:
- 50% shorter lead times
- Quicker reorder turnaround
- Better communication
- Easier quality control

## Challenges and Considerations

- Currency fluctuations affect pricing
- Rising energy costs impacting production
- Competition from lower-cost countries
- Skilled labor shortages in some areas

## Working with Zoony Trading

We help international buyers navigate the Turkish textile market:
- Factory matching based on your requirements
- Quality control and inspections
- Price negotiations
- Logistics coordination

Contact us to explore textile sourcing opportunities in Turkey.`,
    contentAr: `تستمر صناعة المنسوجات التركية في كونها حجر الزاوية في اقتصاد الصادرات في البلاد. تدرس هذه النظرة العامة الشاملة الوضع الحالي للصناعة والفرص لعام 2024.

## نظرة عامة على الصناعة

تركيا هي سادس أكبر مصدر للمنسوجات على مستوى العالم، حيث تساهم الصناعة بحوالي 10% من الصادرات الوطنية. الإحصائيات الرئيسية:
- الصادرات السنوية: أكثر من 12 مليار دولار
- التوظيف: أكثر من 500,000 عامل
- الأسواق الرئيسية: الاتحاد الأوروبي (60%)، الولايات المتحدة (15%)، الشرق الأوسط (10%)

## نقاط القوة الرئيسية

### 1. الميزة الجغرافية
يوفر موقع تركيا وصولاً سريعاً إلى الأسواق الرئيسية:
- 3-5 أيام إلى الاتحاد الأوروبي بالشاحنة
- 7-10 أيام إلى الشرق الأوسط
- القرب من مصادر المواد الخام

### 2. التكامل الرأسي
العديد من الشركات المصنعة التركية تتحكم في سلسلة الإنتاج بأكملها:
- الغزل
- النسيج/الحياكة
- الصباغة والتشطيب
- تصنيع الملابس

### 3. معايير الجودة
تلبي المنسوجات التركية معايير دولية صارمة:
- مرافق معتمدة OEKO-TEX
- منتجات عضوية معتمدة GOTS
- الامتثال لـ EU REACH

## الاتجاهات الناشئة

### الاستدامة
- زيادة استخدام المواد المعاد تدويرها
- التصنيع بالطاقة الشمسية
- تقنيات الحفاظ على المياه
- نمو إنتاج القطن العضوي

### التكامل التكنولوجي
- تطوير الأقمشة الذكية
- قدرات الطباعة الرقمية
- مراقبة الجودة بالذكاء الاصطناعي
- تبني الصناعة 4.0

### ابتكار المنتجات
- توسع المنسوجات التقنية
- نمو المنسوجات الطبية
- تنويع المنسوجات المنزلية
- التركيز على الملابس الرياضية

## الفرص للمشترين

### تصنيع العلامة الخاصة
الشركات المصنعة التركية تتفوق في:
- تطوير العينات السريع
- الحد الأدنى المرن للطلبات
- التصاميم المخصصة
- الامتثال للعلامة التجارية

### التوريد المستدام
خيارات متزايدة لـ:
- منتجات القطن العضوي
- أقمشة البوليستر المعاد تدويرها
- المواد القابلة للتحلل
- سلاسل التوريد القابلة للتتبع

### سرعة الوصول إلى السوق
مقارنة بالموردين الآسيويين:
- أوقات تسليم أقصر بنسبة 50%
- دوران إعادة الطلب أسرع
- تواصل أفضل
- مراقبة جودة أسهل

## التحديات والاعتبارات

- تقلبات العملة تؤثر على الأسعار
- ارتفاع تكاليف الطاقة يؤثر على الإنتاج
- المنافسة من البلدان ذات التكلفة الأقل
- نقص العمالة الماهرة في بعض المناطق

## العمل مع زوني للتجارة

نساعد المشترين الدوليين في التنقل في سوق المنسوجات التركي:
- مطابقة المصانع بناءً على متطلباتك
- مراقبة الجودة والتفتيش
- مفاوضات الأسعار
- تنسيق الخدمات اللوجستية

تواصل معنا لاستكشاف فرص توريد المنسوجات في تركيا.`,
    category: "Turkish Trade",
    categoryAr: "التجارة التركية",
    image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1200",
    date: "2023-12-28",
    readTime: "7 min",
    author: "Fatima Ali",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    authorBio: "Industry Analyst specializing in Turkish manufacturing sectors.",
    authorBioAr: "محللة صناعية متخصصة في قطاعات التصنيع التركية."
  },
  {
    id: "5",
    title: "Customs Documentation: Essential Papers for Turkish Imports",
    titleAr: "وثائق الجمارك: الأوراق الأساسية للاستيراد من تركيا",
    excerpt: "Complete checklist of required documentation for smooth customs clearance when importing goods from Turkey.",
    excerptAr: "قائمة كاملة بالوثائق المطلوبة للتخليص الجمركي السلس عند استيراد البضائع من تركيا.",
    content: `Proper documentation is the key to smooth customs clearance. This guide covers all essential documents required when importing goods from Turkey.

## Essential Documents Checklist

### 1. Commercial Invoice
The commercial invoice must include:
- Seller and buyer details
- Invoice number and date
- Description of goods
- HS codes for each item
- Unit prices and total value
- Currency of transaction
- Payment terms
- Incoterms used

### 2. Packing List
Detailed breakdown including:
- Number of packages
- Type of packaging
- Contents of each package
- Gross and net weights
- Dimensions
- Marks and numbers

### 3. Bill of Lading (B/L) or Airway Bill
For sea freight (B/L):
- Original or switch B/L
- Marked as "negotiable" or "straight"
- Correct consignee details
- Port to port information

For air freight (AWB):
- Original AWB copies
- Carrier information
- Flight details

### 4. Certificate of Origin
Required for:
- Preferential tariff treatment
- EU-Turkey customs union benefits
- Free trade agreement claims

Types:
- EUR.1 (EU movement certificate)
- ATR (Turkey-EU preferential)
- Form A (GSP beneficiary countries)
- Chamber of Commerce certificates

### 5. Insurance Certificate
Should show:
- Policy number
- Insured value (usually CIF + 10%)
- Coverage type
- Named insured parties
- Risk covered
- Valid dates

## Product-Specific Documents

### Food Products
- Health certificate
- Phytosanitary certificate (plants)
- Veterinary certificate (animal products)
- Laboratory analysis reports
- Halal certification (if required)

### Textiles
- OEKO-TEX certificate
- Quality test reports
- Composition certificates
- Country of origin labels

### Machinery
- CE marking documentation
- Technical specifications
- User manuals
- Warranty certificates

### Chemicals
- Material Safety Data Sheets (MSDS)
- REACH compliance documentation
- Dangerous goods declaration (if applicable)

## Pre-Shipment Inspection

Some countries require:
- Pre-shipment inspection certificate (PSI)
- Quality inspection reports
- Loading supervision reports

## Common Documentation Mistakes

Avoid these errors:
- Inconsistent values across documents
- Missing HS codes
- Incorrect origin declarations
- Unsigned or unstamped documents
- Missing original documents
- Expired certificates

## Documentation Flow

1. **Before Shipment**: Confirm document requirements
2. **During Production**: Arrange certifications
3. **Pre-Shipment**: Collect and verify documents
4. **Shipment**: Ensure all originals are couriered
5. **Arrival**: Present complete documentation

## Zoony Trading Support

We assist with:
- Document preparation guidance
- Document verification
- Customs broker coordination
- Compliance checking
- Problem resolution

Contact us to ensure your imports clear customs smoothly.`,
    contentAr: `التوثيق الصحيح هو مفتاح التخليص الجمركي السلس. يغطي هذا الدليل جميع الوثائق الأساسية المطلوبة عند استيراد البضائع من تركيا.

## قائمة الوثائق الأساسية

### 1. الفاتورة التجارية
يجب أن تتضمن الفاتورة التجارية:
- تفاصيل البائع والمشتري
- رقم الفاتورة والتاريخ
- وصف البضائع
- رموز النظام المنسق لكل صنف
- أسعار الوحدات والقيمة الإجمالية
- عملة المعاملة
- شروط الدفع
- شروط التجارة الدولية المستخدمة

### 2. قائمة التعبئة
تفصيل مفصل يتضمن:
- عدد الطرود
- نوع التعبئة
- محتويات كل طرد
- الأوزان الإجمالية والصافية
- الأبعاد
- العلامات والأرقام

### 3. بوليصة الشحن أو بوليصة الشحن الجوي
للشحن البحري (B/L):
- بوليصة أصلية أو محولة
- موضحة كـ "قابلة للتداول" أو "مباشرة"
- تفاصيل المرسل إليه الصحيحة
- معلومات من ميناء إلى ميناء

للشحن الجوي (AWB):
- نسخ بوليصة الشحن الجوي الأصلية
- معلومات الناقل
- تفاصيل الرحلة

### 4. شهادة المنشأ
مطلوبة لـ:
- المعاملة التعريفية التفضيلية
- مزايا الاتحاد الجمركي التركي-الأوروبي
- مطالبات اتفاقية التجارة الحرة

الأنواع:
- EUR.1 (شهادة حركة الاتحاد الأوروبي)
- ATR (تفضيلية تركيا-الاتحاد الأوروبي)
- النموذج A (دول نظام الأفضليات المعمم)
- شهادات غرفة التجارة

### 5. شهادة التأمين
يجب أن تظهر:
- رقم البوليصة
- القيمة المؤمنة (عادة CIF + 10%)
- نوع التغطية
- الأطراف المؤمنة
- المخاطر المغطاة
- التواريخ الصالحة

## الوثائق الخاصة بالمنتج

### المنتجات الغذائية
- الشهادة الصحية
- الشهادة الصحية النباتية (للنباتات)
- الشهادة البيطرية (المنتجات الحيوانية)
- تقارير التحليل المخبري
- شهادة الحلال (إذا لزم الأمر)

### المنسوجات
- شهادة OEKO-TEX
- تقارير اختبار الجودة
- شهادات التركيب
- ملصقات بلد المنشأ

### الآلات
- وثائق علامة CE
- المواصفات الفنية
- أدلة المستخدم
- شهادات الضمان

### الكيماويات
- صحائف بيانات سلامة المواد (MSDS)
- وثائق الامتثال لـ REACH
- إعلان البضائع الخطرة (إن وجد)

## التفتيش قبل الشحن

بعض الدول تتطلب:
- شهادة التفتيش قبل الشحن (PSI)
- تقارير فحص الجودة
- تقارير الإشراف على التحميل

## أخطاء التوثيق الشائعة

تجنب هذه الأخطاء:
- قيم غير متسقة عبر الوثائق
- رموز HS مفقودة
- إعلانات منشأ غير صحيحة
- وثائق غير موقعة أو مختومة
- وثائق أصلية مفقودة
- شهادات منتهية الصلاحية

## تدفق التوثيق

1. **قبل الشحن**: تأكيد متطلبات الوثائق
2. **أثناء الإنتاج**: ترتيب الشهادات
3. **قبل الشحن**: جمع والتحقق من الوثائق
4. **الشحن**: ضمان إرسال جميع الأصول بالبريد السريع
5. **الوصول**: تقديم التوثيق الكامل

## دعم زوني للتجارة

نساعد في:
- إرشادات إعداد الوثائق
- التحقق من الوثائق
- تنسيق وسيط الجمارك
- فحص الامتثال
- حل المشاكل

تواصل معنا لضمان تخليص وارداتك جمركياً بسلاسة.`,
    category: "Logistics",
    categoryAr: "الخدمات اللوجستية",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200",
    date: "2023-12-20",
    readTime: "5 min",
    author: "Hassan Mahmoud",
    authorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    authorBio: "Customs and compliance expert with extensive experience in Turkish trade regulations.",
    authorBioAr: "خبير جمارك وامتثال مع خبرة واسعة في لوائح التجارة التركية."
  },
  {
    id: "6",
    title: "Negotiating with Turkish Manufacturers: Cultural Tips",
    titleAr: "التفاوض مع المصنعين الأتراك: نصائح ثقافية",
    excerpt: "Master the art of negotiation with Turkish business partners by understanding cultural nuances and best practices.",
    excerptAr: "أتقن فن التفاوض مع الشركاء التجاريين الأتراك من خلال فهم الفروق الثقافية وأفضل الممارسات.",
    content: `Successful business relationships in Turkey depend heavily on understanding cultural dynamics. This guide will help you navigate negotiations with Turkish manufacturers effectively.

## Understanding Turkish Business Culture

### Relationship First
- Turks prefer doing business with people they know and trust
- Initial meetings focus on building rapport
- Personal connections matter significantly
- Don't rush straight to business

### Communication Style
- Direct but polite communication is appreciated
- Body language is important
- Eye contact shows confidence and honesty
- Avoid aggressive negotiating tactics

### Time Perception
- Meetings may start slightly late
- Allow flexibility in scheduling
- Patience is valued
- Long-term relationships trump quick deals

## Preparation Tips

### Before the Meeting
1. Research the company thoroughly
2. Prepare a professional presentation
3. Bring business cards (bilingual if possible)
4. Learn a few Turkish phrases
5. Understand market prices

### What to Wear
- Business formal for first meetings
- Conservative dress is appreciated
- Quality matters more than flashiness

## During Negotiations

### Building Trust
- Share information about your company
- Be transparent about your requirements
- Show genuine interest in their business
- Accept hospitality (tea, coffee, meals)

### Discussing Business
- Start with general discussion
- Gradually move to specifics
- Be prepared for back-and-forth
- Don't show impatience

### Price Negotiations
- Initial prices often have room for negotiation
- Focus on value, not just price
- Consider volume commitments
- Ask about payment term flexibility

### Common Negotiation Points
- Unit prices and volume discounts
- Payment terms (L/C, T/T, etc.)
- Delivery schedules
- Quality specifications
- Warranty and returns

## Best Practices

### Do's
- Show respect for Turkish hospitality
- Be prepared to share meals
- Follow up in writing after meetings
- Honor your commitments
- Build long-term relationships
- Be patient with the process

### Don'ts
- Don't be too informal initially
- Avoid discussing politics
- Don't reject hospitality
- Never compare to competitors negatively
- Don't issue ultimatums
- Avoid excessive haggling

## Cultural Nuances

### Gift Giving
- Small gifts are appreciated
- Quality items from your country
- Avoid alcohol unless certain it's appropriate

### Religious Considerations
- Be aware of prayer times
- Respect Ramadan schedules
- Halal food requirements

### Holidays
- Major holidays affect business
- Plan around:
  - Eid al-Fitr
  - Eid al-Adha
  - Republic Day
  - National holidays

## Follow-Up

After meetings:
- Send thank you emails
- Summarize discussed points
- Provide requested information promptly
- Maintain regular communication

## Working with Zoony Trading

We bridge cultural gaps by:
- Facilitating introductions
- Providing translation support
- Offering cultural guidance
- Managing negotiations
- Ensuring clear communication

Let us help you build successful relationships with Turkish manufacturers.`,
    contentAr: `تعتمد علاقات الأعمال الناجحة في تركيا بشكل كبير على فهم الديناميكيات الثقافية. سيساعدك هذا الدليل على التنقل في المفاوضات مع الشركات المصنعة التركية بفعالية.

## فهم ثقافة الأعمال التركية

### العلاقة أولاً
- يفضل الأتراك التعامل مع الأشخاص الذين يعرفونهم ويثقون بهم
- الاجتماعات الأولى تركز على بناء العلاقة
- العلاقات الشخصية مهمة جداً
- لا تتسرع مباشرة إلى العمل

### أسلوب التواصل
- التواصل المباشر ولكن المهذب مقدر
- لغة الجسد مهمة
- التواصل البصري يظهر الثقة والصدق
- تجنب أساليب التفاوض العدوانية

### إدراك الوقت
- قد تبدأ الاجتماعات متأخرة قليلاً
- اسمح بالمرونة في الجدولة
- الصبر مقدر
- العلاقات طويلة المدى تتفوق على الصفقات السريعة

## نصائح التحضير

### قبل الاجتماع
1. ابحث عن الشركة جيداً
2. جهز عرضاً تقديمياً احترافياً
3. أحضر بطاقات العمل (ثنائية اللغة إن أمكن)
4. تعلم بعض العبارات التركية
5. افهم أسعار السوق

### ماذا ترتدي
- ملابس رسمية للاجتماعات الأولى
- الملابس المحافظة مقدرة
- الجودة أهم من البهرجة

## أثناء المفاوضات

### بناء الثقة
- شارك معلومات عن شركتك
- كن شفافاً بشأن متطلباتك
- أظهر اهتماماً حقيقياً بأعمالهم
- اقبل الضيافة (الشاي، القهوة، الوجبات)

### مناقشة الأعمال
- ابدأ بنقاش عام
- انتقل تدريجياً إلى التفاصيل
- كن مستعداً للمفاوضات
- لا تظهر نفاد الصبر

### مفاوضات الأسعار
- الأسعار الأولية غالباً ما يكون فيها مجال للتفاوض
- ركز على القيمة، ليس السعر فقط
- فكر في التزامات الحجم
- اسأل عن مرونة شروط الدفع

### نقاط التفاوض الشائعة
- أسعار الوحدات وخصومات الحجم
- شروط الدفع (خطاب اعتماد، تحويل تلغرافي، إلخ)
- جداول التسليم
- مواصفات الجودة
- الضمان والإرجاع

## أفضل الممارسات

### افعل
- أظهر احتراماً للضيافة التركية
- كن مستعداً لمشاركة الوجبات
- تابع كتابياً بعد الاجتماعات
- احترم التزاماتك
- ابنِ علاقات طويلة المدى
- كن صبوراً مع العملية

### لا تفعل
- لا تكن غير رسمي جداً في البداية
- تجنب مناقشة السياسة
- لا ترفض الضيافة
- لا تقارن بالمنافسين بشكل سلبي
- لا تصدر إنذارات
- تجنب المساومة المفرطة

## الفروق الثقافية

### تقديم الهدايا
- الهدايا الصغيرة مقدرة
- عناصر عالية الجودة من بلدك
- تجنب الكحول ما لم تكن متأكداً من أنه مناسب

### الاعتبارات الدينية
- كن على علم بأوقات الصلاة
- احترم جداول رمضان
- متطلبات الطعام الحلال

### العطلات
- العطلات الكبرى تؤثر على الأعمال
- خطط حول:
  - عيد الفطر
  - عيد الأضحى
  - يوم الجمهورية
  - العطلات الوطنية

## المتابعة

بعد الاجتماعات:
- أرسل رسائل شكر بالبريد الإلكتروني
- لخص النقاط المناقشة
- قدم المعلومات المطلوبة بسرعة
- حافظ على التواصل المنتظم

## العمل مع زوني للتجارة

نسد الفجوات الثقافية من خلال:
- تسهيل التقديمات
- توفير دعم الترجمة
- تقديم التوجيه الثقافي
- إدارة المفاوضات
- ضمان التواصل الواضح

دعنا نساعدك في بناء علاقات ناجحة مع الشركات المصنعة التركية.`,
    category: "Sourcing Tips",
    categoryAr: "نصائح التوريد",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200",
    date: "2023-12-15",
    readTime: "6 min",
    author: "Layla Ibrahim",
    authorImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
    authorBio: "Business Development Manager with extensive experience in Turkish-Arab trade relations.",
    authorBioAr: "مديرة تطوير الأعمال مع خبرة واسعة في العلاقات التجارية التركية-العربية."
  }
];

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const { t, isRTL, language } = useLanguage();

  const post = blogPosts.find(p => p.id === id);
  const relatedPosts = blogPosts.filter(p => p.id !== id && p.category === post?.category).slice(0, 3);

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = language === "ar" ? post?.titleAr : post?.title;
    
    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title || '')}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title || '')}`,
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast.success(language === "ar" ? "تم نسخ الرابط!" : "Link copied!");
      return;
    }

    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {language === "ar" ? "المقال غير موجود" : "Article Not Found"}
          </h1>
          <p className="text-muted-foreground mb-8">
            {language === "ar" ? "عذراً، لم نتمكن من العثور على هذا المقال." : "Sorry, we couldn't find this article."}
          </p>
          <Link to="/blog">
            <Button>
              <ArrowLeft className={`w-4 h-4 ${isRTL ? "ml-2 rotate-180" : "mr-2"}`} />
              {language === "ar" ? "العودة للمدونة" : "Back to Blog"}
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const title = language === "ar" ? post.titleAr : post.title;
  const content = language === "ar" ? post.contentAr : post.content;
  const category = language === "ar" ? post.categoryAr : post.category;
  const authorBio = language === "ar" ? post.authorBioAr : post.authorBio;

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
              <Link to="/" className="hover:text-primary transition-colors whitespace-nowrap">
                {language === "ar" ? "الرئيسية" : "Home"}
              </Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-primary transition-colors whitespace-nowrap">
                {language === "ar" ? "المدونة" : "Blog"}
              </Link>
              <span className="hidden sm:inline">/</span>
              <span className="text-foreground line-clamp-1 hidden sm:inline">{title}</span>
            </div>

            {/* Category & Date */}
            <div className={`flex items-center gap-2 sm:gap-4 mb-4 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                {category}
              </Badge>
              <span className={`flex items-center gap-1 text-xs sm:text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                {new Date(post.date).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
              <span className={`flex items-center gap-1 text-xs sm:text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              {title}
            </h1>

            {/* Author */}
            <div className={`flex items-center gap-3 sm:gap-4 mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
              <img
                src={post.authorImage}
                alt={post.author}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-primary/20 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-semibold text-foreground text-sm sm:text-base">{post.author}</p>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{authorBio}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video rounded-2xl overflow-hidden">
              <img
                src={post.image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className={`flex gap-8 ${isRTL ? "flex-row-reverse" : ""}`}>
              {/* Share Sidebar - Desktop */}
              <div className="hidden lg:flex flex-col gap-3 sticky top-32 h-fit">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  {language === "ar" ? "شارك" : "Share"}
                </p>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare('facebook')}
                  className="rounded-full hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare('twitter')}
                  className="rounded-full hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare('linkedin')}
                  className="rounded-full hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare('copy')}
                  className="rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>

              {/* Article Content */}
              <article className="flex-1 prose prose-lg dark:prose-invert max-w-none">
                <div 
                  className="text-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: content
                      .replace(/## (.*)/g, '<h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">$1</h2>')
                      .replace(/### (.*)/g, '<h3 class="text-xl font-semibold mt-6 mb-3 text-foreground">$1</h3>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
                      .replace(/- (.*)/g, '<li class="ml-6 mb-2 text-muted-foreground">$1</li>')
                      .replace(/\n\n/g, '</p><p class="mb-4 text-muted-foreground">')
                      .replace(/\| (.*) \|/g, (match) => {
                        const cells = match.split('|').filter(Boolean).map(cell => cell.trim());
                        return `<tr class="border-b border-border">${cells.map(cell => `<td class="py-2 px-4">${cell}</td>`).join('')}</tr>`;
                      })
                  }}
                />
              </article>
            </div>

            {/* Share - Mobile */}
            <div className="lg:hidden mt-8 pt-8 border-t border-border">
              <p className="text-sm font-medium text-muted-foreground mb-4">
                {language === "ar" ? "شارك هذا المقال" : "Share this article"}
              </p>
              <div className={`flex gap-2 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('facebook')}
                  className="flex-1 min-w-[100px]"
                >
                  <Facebook className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                  <span className="hidden xs:inline">Facebook</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('twitter')}
                  className="flex-1 min-w-[100px]"
                >
                  <Twitter className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                  <span className="hidden xs:inline">Twitter</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('linkedin')}
                  className="flex-1 min-w-[100px]"
                >
                  <Linkedin className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                  <span className="hidden xs:inline">LinkedIn</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('copy')}
                  className="flex-1 min-w-[100px]"
                >
                  <Copy className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                  <span className="hidden xs:inline">{language === "ar" ? "نسخ" : "Copy"}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-8">
                {language === "ar" ? "مقالات ذات صلة" : "Related Articles"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.id}`}
                    className="group bg-card border border-border rounded-xl overflow-hidden hover-lift"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={language === "ar" ? relatedPost.titleAr : relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <Badge variant="secondary" className="mb-2 text-xs">
                        {language === "ar" ? relatedPost.categoryAr : relatedPost.category}
                      </Badge>
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {language === "ar" ? relatedPost.titleAr : relatedPost.title}
                      </h3>
                      <div className={`flex items-center gap-3 text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className={`flex items-center gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <Clock className="w-3 h-3" />
                          {relatedPost.readTime}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Blog CTA */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <Link to="/blog">
            <Button variant="outline" size="lg">
              <ArrowLeft className={`w-4 h-4 ${isRTL ? "ml-2 rotate-180" : "mr-2"}`} />
              {language === "ar" ? "العودة إلى المدونة" : "Back to Blog"}
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BlogPost;
