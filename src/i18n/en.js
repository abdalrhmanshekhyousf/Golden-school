// القاموس الإنجليزي: المفتاح هو النص العربي كما يظهر في الواجهة
export const EN = {
  // ---------- عام ----------
  'إلغاء': 'Cancel', 'إغلاق': 'Close', 'حذف': 'Delete', 'تعديل': 'Edit', 'إيقاف': 'Disable', 'تفعيل': 'Enable',
  'حفظ التغييرات': 'Save changes', 'جاري الحفظ...': 'Saving...', 'جاري التحميل...': 'Loading...',
  'جاري الإنشاء...': 'Creating...', 'جاري الحذف...': 'Deleting...', 'جاري النشر...': 'Publishing...',
  'جاري الدخول...': 'Signing in...', 'تم الحفظ': 'Saved', 'بحث...': 'Search...', 'تنزيل': 'Install',
  'الكل': 'All', 'من': 'of', 'لا توجد نتائج': 'No results', 'الإجراءات': 'Actions', 'إجراءات': 'Actions',
  'الحالة': 'Status', 'الاسم': 'Name', 'الاسم الكامل': 'Full name', 'البريد الإلكتروني': 'Email',
  'كلمة المرور': 'Password', 'الدور': 'Role', 'المادة': 'Subject', 'الصف': 'Class', 'المدرسة': 'School',
  'المدينة': 'City', 'رقم الهاتف': 'Phone', 'ملاحظات': 'Notes', 'الحصة': 'Period', 'التوقيت': 'Time',
  'حدث خطأ': 'Something went wrong', 'الآن': 'just now', 'تحديث تلقائي': 'Live updates',
  'تبديل اللغة / Change Language': 'Change language / تبديل اللغة',
  'الوضع الداكن': 'Dark mode', 'الوضع الفاتح': 'Light mode',
  'أ': 'A', 'ب': 'B', 'حصص': 'periods', 'درجة': 'pts', 'درجات': 'pts', 'واجب': 'assignment',
  'مقررات': 'courses', 'مستخدم': 'user', 'مستخدم.': 'users.', 'مستخدم).': 'users).', '" بالكامل': '" permanently',

  // ---------- الأيام ----------
  'الأحد': 'Sunday', 'الإثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday',
  'الخميس': 'Thursday', 'الجمعة': 'Friday', 'السبت': 'Saturday',

  // ---------- الأدوار ----------
  'مدير عام': 'Super admin', 'مدير التطبيق': 'App admin', 'مدير مدرسة': 'School admin', 'مدير المدرسة': 'School admin',
  'مدير': 'Admin', 'معلم': 'Teacher', 'مدرس': 'Teacher', 'طالب': 'Student', 'الإدارة': 'Administration',
  'المعلمون': 'Teachers', 'المدرسين': 'Teachers', 'معلمين': 'teachers', 'الطلاب': 'Students',
  'المدارس': 'Schools', 'مدراء المدارس': 'School admins', 'المستخدمين': 'Users', 'المستخدم': 'User',
  'كل الأدوار': 'All roles', 'كل المدارس': 'All schools', 'نشط': 'Active', 'موقوف': 'Disabled',
  'موقوف (لا يستطيع الدخول)': 'Disabled (cannot sign in)', 'الكادر التعليمي': 'Teaching staff',

  // ---------- المواد ----------
  'لغة عربية': 'Arabic', 'رياضيات': 'Mathematics', 'علوم': 'Science', 'لغة إنجليزية': 'English',
  'لغة تركية': 'Turkish', 'ديانة': 'Religion', 'تربية رياضية': 'Physical education', 'موسيقى': 'Music',
  'رسم': 'Art', 'بدون مادة': 'No subject', 'إنجليزي': 'English',

  // ---------- الحصص والجداول ----------
  'الحصة الأولى': '1st period', 'الحصة الثانية': '2nd period', 'الحصة الثالثة': '3rd period',
  'الحصة الرابعة': '4th period', 'الحصة الخامسة': '5th period', 'الحصة السادسة': '6th period',
  'حصة أساسية': 'Core period', 'منتهية': 'Finished', 'جارية حالياً': 'In progress', 'قادمة': 'Upcoming',
  'الجدول الدراسي الأسبوعي': 'Weekly timetable', 'جدول الحصص والمواعيد': 'Timetable & schedule',
  'استعرض جدول حصصك الأسبوعي، القاعات الدراسية، والأوقات المخصصة لكل صف.': 'Browse your weekly periods, rooms and times for each class.',
  'تحميل الجدول (PDF)': 'Download timetable (PDF)', 'إجمالي حصص اليوم:': "Today's periods:",
  'لا توجد حصص دراسية في هذا اليوم': 'No periods on this day',
  'يوم عطلة أو لا يوجد مقررات مسندة في جدول اليوم.': 'A day off, or no periods assigned for today.',
  'الحصص المقرر إعطاؤها يوم': 'Periods scheduled on', 'حصص يوم': 'Periods on', 'حصص مسجلة': 'periods scheduled',
  'القاعة:': 'Room:', 'القاعة / الغرفة الصفية': 'Room / classroom', 'قاعة 101': 'Room 101',
  'جداول الحصص الدراسية': 'Class timetables',
  'إدارة وتوزيع الحصص الأسبوعية للمراحل الدراسية من الأول حتى التاسع.': 'Manage and distribute weekly periods for grades 1 through 9.',
  'إضافة حصة جديدة': 'Add period', 'إضافة حصة جديدة لـ': 'Add a new period for', 'حفظ الحصة': 'Save period',
  'اختر المعلم': 'Choose teacher', 'الرجاء اختيار المعلم': 'Please choose a teacher',
  'أضف معلمين أولاً من إدارة المستخدمين': 'Add teachers first from User management',
  'المادة الدراسية': 'Subject', 'المادة التعليمية': 'Subject', 'الأستاذ المسؤول': 'Teacher in charge',
  'اسم المعلم': 'Teacher name', 'تعذر حفظ الحصة:': 'Could not save the period:', 'تعذر حذف الحصة:': 'Could not delete the period:',
  'تنظيم الوقت الأكاديمي': 'Academic time planning', 'جدولي الدراسي': 'My timetable', 'جدول حصصي': 'My periods',
  'تابع حصصك الدراسية اليومية، أوقاتها، والقاعات المقررة لكل مادة.': 'Follow your daily periods, their times and rooms for each subject.',

  // ---------- الصفوف ----------
  'اختر الصف': 'Choose class', 'اختر الصف الدراسي': 'Choose class', 'الصف الدراسي': 'Class',
  'الشعبة الدراسية': 'Section', 'الصف:': 'Class:', 'الصف / المادة': 'Class / subject',
  'المستوى الدراسي': 'Grade level', 'المستويات الدراسية': 'Grade levels', 'اختر المادة': 'Choose subject',
  'المادة / القسم': 'Subject / class', 'المادة:': 'Subject:',

  // ---------- القائمة الجانبية ----------
  'لوحة التحكم': 'Dashboard', 'إدارة المستخدمين': 'User management', 'الجداول المدرسية': 'Timetables',
  'المقررات التعليمية': 'Courses', 'لوحة المعلم': 'Teacher dashboard', 'الحضور والغياب': 'Attendance',
  'الواجبات والدرجات': 'Assignments & grades', 'نظرة عامة': 'Overview', 'الواجبات والمهام': 'Assignments',
  'سجل العلامات': 'Grades', 'تسجيل الخروج': 'Sign out', 'بوابة الإدارة': 'Admin portal',
  'بوابة المعلم': 'Teacher portal', 'بوابة الطالب': 'Student portal',

  // ---------- الدخول ----------
  'أهلاً بك مجدداً': 'Welcome back', 'سجّل دخولك بالحساب الذي أعطتك إياه إدارة المدرسة': 'Sign in with the account your school gave you',
  'تسجيل الدخول للنظام': 'Sign in', 'نسيت كلمة السر؟': 'Forgot password?',
  'مستقبل التعليم الذكي': 'The future of smart education', 'يبدأ من هنا': 'starts here',
  'منصة إدارة مدرسية متكاملة': 'A complete school management platform',
  'نظام متطور يجمع الإدارة، المعلمين، والطلاب في بيئة رقمية واحدة سلسة، تتيح متابعة الحضور، رصد العلامات، والواجبات بكل كفاءة واحترافية.':
    'One seamless digital space for administrators, teachers and students to track attendance, grades and assignments.',
  'اكتب بريدك الإلكتروني أولاً': 'Enter your email first',
  'اكتب بريدك الإلكتروني أولاً ثم اضغط "نسيت كلمة السر"': 'Enter your email first, then press "Forgot password"',
  'إذا كان البريد مسجلاً، ستصلك رسالة لإعادة تعيين كلمة السر خلال دقائق.': 'If this email is registered, a password reset link will arrive within minutes.',
  'البريد الإلكتروني أو كلمة المرور غير صحيحة': 'Incorrect email or password',
  'محاولات كثيرة، حاول لاحقاً': 'Too many attempts, try again later', 'تعذر الاتصال بالإنترنت': 'No internet connection',
  'البريد الإلكتروني غير صالح': 'Invalid email address', 'هذا الحساب غير مرتبط بأي مدرسة': 'This account is not linked to any school',
  'تم إيقاف هذا الحساب، تواصل مع الإدارة': 'This account is disabled. Contact the administration.',
  'المدرسة المرتبطة بهذا الحساب غير موجودة': "This account's school no longer exists",
  'تم إيقاف حساب المدرسة، تواصل مع إدارة المنصة': 'This school is disabled. Contact the platform administrator.',
  'وضع تجريبي: بيانات وهمية (كلمة السر لكل الحسابات: demo123)': 'Demo mode: sample data (password for all accounts: demo123)',

  // ---------- الإشعارات والبحث ----------
  'الإشعارات والتنبيهات': 'Notifications', 'تحديد الكل مقروء': 'Mark all as read', 'حذف الكل': 'Clear all',
  'لا توجد إشعارات جديدة حالياً.': 'No new notifications.', 'ابحث عن صفحة، واجب، أو إعلان...': 'Search pages, assignments, announcements...',

  // ---------- تثبيت التطبيق ----------
  'نزّل تطبيق Golden School': 'Install the Golden School app', 'افتحه مباشرة من شاشتك الرئيسية مثل أي تطبيق': 'Open it from your home screen like any app',
  'اضغط': 'Tap', 'ثم «إضافة إلى الشاشة الرئيسية»': 'then "Add to Home Screen"',

  // ---------- لوحة المدير ----------
  'لوحة التحكم الرئيسية (Admin Dashboard)': 'Admin dashboard',
  'متابعة إحصائيات الحضور، التوزيع البياني للكوادر، وإدارة النظام بكل مرونة.': 'Track attendance, staff distribution and manage the system with ease.',
  'إضافة مستخدم جديد': 'Add user', 'نسبة الحضور لآخر أيام الدوام': 'Attendance over the last school days',
  'عدد المعلمين حسب المادة': 'Teachers per subject', 'سجل النشاطات الحية في النظام': 'Live activity log',
  'لا توجد نشاطات بعد': 'No activity yet', 'إجمالي الطلاب': 'Total students', 'إجمالي الطلاب:': 'Total students:', 'إجمالي المعلمين': 'Total teachers',
  'لا توجد سجلات حضور بعد. ستظهر هنا بعد أول رصد للحضور.': 'No attendance records yet. They will appear after the first attendance is taken.',
  'لا يوجد معلمون مسجلون بعد.': 'No teachers registered yet.', 'نسبة الحضور:': 'Attendance:',
  'معدل': 'average', 'معدل مرتفع': 'High rate', 'معدل متوسط': 'Medium rate', 'معدل منخفض': 'Low rate',
  'حضور 100%': '100% attendance',

  // ---------- إدارة المستخدمين ----------
  'إدارة المستخدمين والتحليلات': 'User management & analytics',
  'إضافة وتعديل حسابات المعلمين والطلاب، ومتابعة توزيع المعلمين على المواد.': 'Add and edit teacher and student accounts, and track teachers per subject.',
  'ابحث بالاسم أو البريد الإلكتروني...': 'Search by name or email...', 'جاري تحميل المستخدمين...': 'Loading users...',
  'لا يوجد مستخدمين': 'No users', 'لا يوجد مستخدمين بعد.': 'No users yet.', 'اسم المستخدم': 'Username',
  'إنشاء الحساب': 'Create account', 'إضافة مستخدم آخر': 'Add another user', 'نسخ بيانات الدخول': 'Copy login details',
  'تم إنشاء الحساب بنجاح. أعطِ المستخدم بيانات الدخول:': 'Account created. Give the user these login details:',
  'تعديل بيانات المستخدم': 'Edit user', 'حالة الحساب': 'Account status',
  'هل أنت متأكد من حذف هذا المستخدم؟ لن يتمكن من الدخول بعد الآن.': 'Delete this user? They will no longer be able to sign in.',
  'لا يمكن تعديل حساب مدير المدرسة من هنا': "The school admin's account can't be edited here",
  'لا يمكن حذف حساب مدير المدرسة': "The school admin's account can't be deleted",
  'هذا البريد الإلكتروني مستخدم مسبقاً': 'This email is already in use',
  'كلمة المرور ضعيفة (6 أحرف على الأقل)': 'Weak password (at least 6 characters)',
  'كلمة المرور يجب أن تكون 6 أحرف على الأقل': 'Password must be at least 6 characters',
  'ليس لديك صلاحية لهذه العملية': "You don't have permission for this action",
  'ليس لديك صلاحية لهذه العملية (تحقق من قواعد Firestore)': "You don't have permission for this action (check Firestore rules)",
  '6 أحرف على الأقل': 'at least 6 characters',

  // ---------- المقررات ----------
  'إدارة المقررات التعليمية': 'Course management', 'إضافة مقرر جديد': 'Add course', 'إضافة مقرر تعليمي جديد': 'Add a new course',
  'استعراض المناهج الدراسية، ربطها بالمعلمين، وتتبع الساعات والأقسام بسهولة.': 'Browse curricula, link them to teachers and track hours and sections.',
  'ابحث باسم المقرر، الرمز، أو المعلم...': 'Search by course name, code or teacher...', 'إجمالي المقررات': 'Total courses',
  'المقررات المتاحة حالياً': 'Available courses', 'الطلاب المسجلون': 'Enrolled students', 'المقرر الدراسي': 'Course',
  'اسم المقرر': 'Course name', 'رمز المادة': 'Course code', 'عدد الطلاب': 'Students', 'عدد الطلاب المسجلين': 'Enrolled students',
  'الساعات': 'Hours', 'عدد الساعات': 'Hours', 'حالة المادة': 'Course status', 'متاح': 'Available', 'قريباً': 'Coming soon',
  'حفظ المقرر': 'Save course', 'تعديل المقرر': 'Edit course', 'تعديل بيانات المقرر': 'Edit course details', 'حذف المقرر': 'Delete course',
  'جاري تحميل المقررات...': 'Loading courses...', 'لا توجد مقررات بعد. أضف أول مقرر.': 'No courses yet. Add the first one.',
  'لا توجد نتائج مطابقة لعملية البحث.': 'No results match your search.',
  'مثال: البرمجة المتقدمة': 'e.g. Advanced programming', 'مثال: CS101': 'e.g. CS101', 'مثال: 45 ساعة': 'e.g. 45 hours',
  'تعذر حفظ المقرر:': 'Could not save the course:', 'تعذر تعديل المقرر:': 'Could not update the course:', 'تعذر حذف المقرر:': 'Could not delete the course:',
  '3 مراحل': '3 levels',

  // ---------- المدير العام ----------
  'لوحة المدير العام': 'Super admin panel', 'إدارة المدارس والمنصة': 'Schools & platform management',
  'أضف مدارس جديدة، أنشئ حسابات مدرائها، وراقب جميع المستخدمين.': 'Add schools, create their admin accounts and oversee all users.',
  'إضافة مدرسة جديدة': 'Add school', 'لا توجد مدارس بعد': 'No schools yet', 'بيانات المدرسة': 'School details',
  'اسم المدرسة': 'School name', 'حساب مدير المدرسة': 'School admin account', 'اسم المدير': 'Admin name',
  'توليد كلمة مرور': 'Generate password', 'إنشاء المدرسة وحساب المدير': 'Create school & admin account',
  'تم إنشاء مدرسة': 'School created:', 'وحساب مديرها بنجاح. أرسل بيانات الدخول لمدير المدرسة:': "and its admin account. Send these login details to the school admin:",
  'حذف المدرسة بالكامل': 'Delete school permanently', 'حذف مدرسة "': 'Delete school "', 'حذف نهائي': 'Delete permanently',
  'اكتب اسم المدرسة للتأكيد:': 'Type the school name to confirm:', 'لا يمكن التراجع عن هذه العملية.': 'This cannot be undone.',
  'سيتم حذف كل بيانات المدرسة (المقررات، الجداول، الدرجات، الحضور، الواجبات) وكل حسابات مستخدميها (':
    'All school data (courses, timetables, grades, attendance, assignments) and all its user accounts will be deleted (',
  'عرض أول 50 نتيجة من إجمالي': 'Showing the first 50 of',

  // ---------- المعلم ----------
  'لوحة تحكم المعلم': 'Teacher dashboard', 'إدارة الواجبات، الحضور، وتفاعل الطلاب بسهولة.': 'Manage assignments, attendance and student engagement with ease.',
  'إضافة واجب دراسي جديد': 'New assignment', 'عنوان الواجب': 'Assignment title', 'عنوان الواجب / الوظيفية': 'Assignment title',
  'مثال: حل تمارين الوحدة الأولى': 'e.g. Unit 1 exercises', 'مثال: وظيفية الفصل الثاني - الجبر': 'e.g. Chapter 2 homework - Algebra',
  'مثال: رياضيات': 'e.g. Mathematics', 'مثال: الرياضيات': 'e.g. Mathematics', 'آخر موعد للتسليم': 'Due date',
  'العلامة العظمى': 'Max mark', 'الدرجة الكلية': 'Total marks', 'نشر الواجب للطلاب': 'Publish to students',
  'نشر الواجب وإرسال إشعار للطلاب': 'Publish & notify students', 'يرجى ملء جميع حقول الواجب!': 'Please fill in all assignment fields!',
  'تم نشر الواجب وإرسال الإشعار للطلاب بنجاح!': 'Assignment published and students notified!',
  'تعذر نشر الواجب:': 'Could not publish the assignment:', 'تعذر إضافة الواجب:': 'Could not add the assignment:',
  'سجل الحضور والغياب السريع': 'Quick attendance', 'حفظ واعتماد السجل': 'Save attendance',
  'لا يوجد طلاب في هذا الصف': 'No students in this class', 'لا يوجد طلاب بعد': 'No students yet',
  'لا يوجد طلاب في هذا الصف. يضيفهم مدير المدرسة من إدارة المستخدمين.': 'No students in this class. The school admin adds them from User management.',
  'حاضر': 'Present', 'غائب': 'Absent', 'متأخر': 'Late',
  'إدارة الحضور والغياب': 'Attendance management',
  'قم برصد وتعديل حضور الطلاب للحصص الدراسية ومتابعة حالات الغياب والتأخير بكل سهولة.': 'Take and edit student attendance and follow absences and late arrivals.',
  'تاريخ الرصد:': 'Date:', 'تاريخ اليوم': 'Today', 'بحث عن طالب': 'Find a student', 'ابحث باسم الطالب...': 'Search by student name...',
  'اسم الطالب': 'Student name', 'أزرار الرصد السريع': 'Quick marking', 'إجمالي الكشف:': 'Total:',
  'سجل حضور وتصنيف الطلاب': 'Student attendance sheet', 'السجل اليومي للدوام': 'Daily register',
  'لم يتم العثور على أي طالب مطابق للبحث.': 'No students match your search.',
  'تأكد من مراجعة حالات الطلاب قبل الضغط على زر حفظ السجل.': 'Review each student before saving the register.',
  'تم حفظ سجل الحضور والغياب بنجاح في النظام!': 'Attendance saved successfully!', 'تعذر حفظ الحضور:': 'Could not save attendance:',
  'إدارة الواجبات وتصحيحها': 'Assignments & grading',
  'أنشئ واجبات جديدة لطلابك، استعرض تسليماتهم، وضع علامات التصحيح والملاحظات بكل سهولة.': 'Create assignments, review submissions and give marks and feedback.',
  'إضافة واجب جديد': 'New assignment', 'اختر واجب لاستعراض وتصحيح حلول الطلاب:': 'Choose an assignment to review and grade:',
  'تصحيح حلول الواجب:': 'Grading:', 'حالة التسليم': 'Submission', 'تاريخ التسليم': 'Submitted on', 'الحل:': 'Answer:',
  'وضع العلامة': 'Mark', 'العلامة الممنوحة (من': 'Mark (out of', 'ملاحظات المعلم / التغذية الراجعة': 'Teacher feedback',
  'أضف ملاحظة أو تصحيح للطالب...': 'Add feedback for the student...', 'حفظ واعتماد التصحيح': 'Save grades',
  'تم حفظ التصحيح والدرجات بنجاح وإرسالها للطلاب!': 'Grades saved and sent to students!', 'تعذر حفظ العلامات:': 'Could not save grades:',
  'يمكنك تعديل العلامات وإضافة الملاحظات في أي وقت.': 'You can edit marks and feedback at any time.',
  'لا يوجد واجب محدد': 'No assignment selected', 'لم يتم التسليم': 'Not submitted', 'انقر للتصحيح ←': 'Click to grade →',
  'آخر موعد:': 'Due:', '• التاريخ:': '• Date:', '• الصف:': '• Class:', '• العلامة العظمى:': '• Max mark:',

  // ---------- الطالب ----------
  'بوابة الطالب الأكاديمية': 'Student academic portal', 'أهلاً بك': 'Welcome,',
  'تابع واجباتك الدراسية، استعرض درجاتك، واطلع على تقييمات معلميك بكل سهولة.': 'Follow your assignments, see your grades and your teachers’ feedback.',
  'المعدل التراكمي': 'GPA', 'المعدل التراكمي العام': 'Overall GPA', 'المواد المسجلة': 'Enrolled subjects',
  'واجبات معلقة': 'Pending assignments', 'الواجبات المسلمة': 'Submitted', 'المهام والواجبات المدرسية': 'School assignments',
  'الواجبات المطلوبة (': 'Pending (', 'الواجبات المسلمة (': 'Submitted (', 'الواجبات المسلمة والمصححة (': 'Submitted & graded (',
  'لا توجد واجبات في هذا القسم حالياً.': 'No assignments here right now.', 'تسليم الحل ←': 'Submit answer →',
  'تسليم حل الواجب': 'Submit assignment', 'اكتب إجابتك أو الصق رابط المشروع (GitHub / Vercel):': 'Write your answer or paste a project link (GitHub / Vercel):',
  'اكتب إجابتك أو أضف رابط الحل (GitHub / Vercel أو ملف نصي)': 'Write your answer or add a link (GitHub / Vercel or a text file)',
  'اكتب الإجابة هنا أو الصق الروابط المطلوبة...': 'Write your answer or paste links here...', 'ضع تفاصيل الحل هنا...': 'Write your solution here...',
  'إرسال الحل للمعلم': 'Send to teacher', 'تأكيد وإرسال للمعلم': 'Confirm & send',
  'تم إرسال الحل بنجاح!': 'Answer sent!', 'تم تسليم الواجب بنجاح!': 'Assignment submitted!',
  'تم إرسال حلك إلى المعلم بانتظار التصحيح والرصد.': 'Your answer was sent to the teacher for grading.',
  'تم إدراج الواجب في قائمة المسلمات بانتظار رصد الدرجة من المعلم.': 'The assignment is now in your submitted list, waiting for a mark.',
  'تعذر تسليم الواجب:': 'Could not submit the assignment:', 'آخر موعد للتسليم:': 'Due:', 'تاريخ التسليم:': 'Submitted on:',
  'العلامة:': 'Mark:', 'الدرجة:': 'Mark:', 'ملاحظة المعلم:': 'Teacher feedback:', 'ملاحظة وتصحيح المعلم:': 'Teacher feedback:',
  'بانتظار التسليم': 'Awaiting submission', 'بانتظار رصد المعلم': 'Awaiting grading', 'بانتظار التصحيح': 'Awaiting grading',
  'قيد المراجعة': 'Under review', 'مؤكدة': 'Confirmed', 'تم تسليمها': 'Submitted',
  'مطلوب التسليم': 'To do', 'تم التسليم': 'Submitted', 'تم التسليم (بانتظار التصحيح)': 'Submitted (awaiting grading)', 'تم التصحيح': 'Graded',
  'تتحدث الدرجات تلقائياً بمجرد تصحيح المعلم للحل.': 'Marks update automatically once the teacher grades your work.',
  'الواجبات والمهام الدراسية': 'Assignments', 'واجباتي الدراسية': 'My assignments', 'سجل الواجبات والمهام': 'Assignment history',
  'الأنشطة والمهام المدرسية': 'School activities & tasks',
  'تابع الواجبات المطلوبة منك وقم بتسليم الحلول في موعدها.': 'Follow your assignments and submit on time.',
  'تابع مهامك، سلم حلولك، واطلع على درجات التصحيح والملاحظات فور اعتمادها من المعلم.': 'Follow your tasks, submit answers, and see marks and feedback once graded.',
  'التقارير الأكاديمية والدرجات': 'Academic reports & grades', 'سجل العلامات والتقييمات': 'Grades & assessments',
  'تابع درجاتك في الاختبارات والمشاريع الفصلية، واطلع على تحليلات أدائك الدراسي.': 'Follow your exam and project marks and your performance.',
  'تفاصيل الدرجات والاختبارات': 'Grade details', 'الدرجة المحصلة': 'Score', 'التقدير العام': 'Overall rating',
  'إجمالي التقييمات:': 'Total assessments:', 'العلامة الكلية:': 'Total:', 'علامة كاملة!': 'Full marks!',
  'تتحدث هذه العلامات فور رصدها من قِبل أساتذة المواد.': 'These marks update as soon as teachers record them.',
  'بانتظار التسليم ': 'Awaiting submission', 'لا يوجد بعد': 'None yet', 'الحالة الحالية': 'Current status',
  'ممتاز': 'Excellent', 'جيد جداً': 'Very good', 'جيد': 'Good', 'مقبول': 'Pass', 'ضعيف': 'Weak',
};

const ORD = {
  'الأول': 1, 'الثاني': 2, 'الثالث': 3, 'الرابع': 4, 'الخامس': 5,
  'السادس': 6, 'السابع': 7, 'الثامن': 8, 'التاسع': 9,
};
const SEC = { 'أ': 'A', 'ب': 'B' };
const tr = (s) => EN[s] ?? translateDynamic(s) ?? s;

// نصوص فيها متغيرات (الوقت، أسماء الصفوف، سجل النشاطات...)
const RULES = [
  [/^الصف (\S+)(?: \((أ|ب)\))?$/, (m) => ORD[m[1]] ? `Grade ${ORD[m[1]]}${m[2] ? ` (${SEC[m[2]]})` : ''}` : null],
  [/^قاعة (\S+)$/, (m) => `Room ${m[1]}`],
  [/^منذ (\d+) دقيقة$/, (m) => `${m[1]} min ago`],
  [/^منذ (\d+) ساعة$/, (m) => `${m[1]} h ago`],
  [/^منذ (\d+) يوم$/, (m) => `${m[1]} d ago`],
  [/^حذف حصة (.+)؟$/, (m) => `Delete the ${tr(m[1])} period?`],
  [/^هل أنت متأكد من حذف مقرر "(.+)"؟$/s, (m) => `Delete the course "${m[1]}"?`],
  [/^حذف المستخدم "(.+)"؟ لن يتمكن من الدخول بعد الآن\.$/s, (m) => `Delete "${m[1]}"? They will no longer be able to sign in.`],
  [/^حفظ حضور (.+) لليوم$/, (m) => `Save today's attendance for ${tr(m[1])}`],
  [/^لا توجد حصص مسجلة لـ \((.+)\) في يوم (.+)\. اضغط على "إضافة حصة جديدة" لإضافتها\.$/,
    (m) => `No periods for ${tr(m[1])} on ${tr(m[2])}. Press "Add period" to add one.`],
  [/^العلامة: (.+) \/ (.+)$/, (m) => `Mark: ${m[1]} / ${m[2]}`],
  [/^واجب جديد في مادة (.+)$/, (m) => `New ${tr(m[1])} assignment`],
  [/^"(.+)" - آخر موعد للتسليم (.+)$/, (m) => `"${m[1]}" - due ${m[2]}`],
  [/^قام (.+) بإدراج واجب جديد: "(.+)"\. يرجى التسليم قبل (.+)\.$/, (m) => `${m[1]} posted a new assignment: "${m[2]}". Please submit before ${m[3]}.`],
  [/^نشر (.+) واجب "(.+)" لـ (.+)$/, (m) => `${m[1]} published "${m[2]}" for ${tr(m[3])}`],
  [/^رصد (.+) حضور (.+?)(?: ليوم (.+))?$/, (m) => `${m[1]} took attendance for ${tr(m[2])}${m[3] ? ` on ${m[3]}` : ''}`],
  [/^صحّح (.+) واجب "(.+)"$/, (m) => `${m[1]} graded "${m[2]}"`],
  [/^تمت إضافة مستخدم جديد: (.+) \((.+)\)$/, (m) => `New user added: ${m[1]} (${tr(m[2])})`],
  [/^تم تعديل بيانات المستخدم: (.+)$/, (m) => `User updated: ${m[1]}`],
  [/^تم حذف المستخدم: (.*)$/, (m) => `User deleted: ${m[1]}`],
  [/^تمت إضافة حصة (.+) لـ (.+) يوم (.+)$/, (m) => `Added a ${tr(m[1])} period for ${tr(m[2])} on ${tr(m[3])}`],
  [/^(.+): (\d+)%$/, (m) => (EN[m[1]] ? `${EN[m[1]]}: ${m[2]}%` : null)],
];

export function translateDynamic(s) {
  for (const [re, fn] of RULES) {
    const m = s.match(re);
    if (m) { const r = fn(m); if (r != null) return r; }
  }
  return null;
}
