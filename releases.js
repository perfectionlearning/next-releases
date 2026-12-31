// Next Releases - release data.
// Newest release first. To add a release, copy the R26.2 block, put it on top and edit it.
// status: "upcoming" or "released". url: null until the article is live.
// summary: 1-2 sentences shown at the top - the short version of what's changing.
// screenshots: groups, one per change. Put images in img/<release id>/ and list them under a group's shots (file, label).

window.RELEASES = [
  {
    id: "r26-7",
    label: "R26.7",
    status: "released",
    dates: "Released 12/27/2026",
    note: "Live on production since the evening of 12/27 and checked on production 12/27-12/28. Added since then: Wiley categories (PN-2601, checked 12/29) and the prompt when leaving Add Items (PN-2392, checked 12/30). The Support Center articles below are published.",
    summary: "An updated Assessment Builder, reopening submitted work, a cleaner student To Do list, and fixes for test submission, grading, and Connections Reading status.",
    updated: "12/30/2026",
    contact: "Katrina Keay",
    changes: [
      { area: "Assignments", title: "Reopen submitted work",
        detail: "While students can still work on an assignment, teachers can reopen submitted work for one student or several. Answers and feedback stay, and all scores are cleared. Teacher-scored questions need grading again after the student resubmits.",
        tickets: ["PN-2256"] },
      { area: "Assignments", title: "Overdue work moves to My Progress",
        detail: "After the due date (or the end date with a Grace Period), unfinished Interactive Edition and Fluency Lab work leaves To Do and shows in My Progress as Incomplete. Students can still submit it.",
        tickets: ["PN-2162"] },
      { area: "Reports", title: "Averages count finished, graded work",
        detail: "The Class Average includes only students whose work is submitted and fully graded.",
        tickets: ["PN-2256"] },
      { area: "Assessment Builder", title: "Choose question types",
        detail: "Question types are listed with counts, grouped as Auto-scored and Teacher-scored. Multi-part questions count once, and True/False questions are labeled correctly.",
        tickets: ["PN-2444", "PN-2599", "PN-2600"] },
      { area: "Assessment Builder", title: "Better automatic selection",
        detail: "Multi-part questions stay together, and questions are spread more evenly across standards or topics and difficulty. Generate Replacement Question offers new questions.",
        tickets: ["PN-2586", "PN-2509"] },
      { area: "Assessment Builder", title: "Longer assessments and complete passage lists",
        detail: "Adding 30 or more questions no longer shows an error, the passage list shows every passage, and each passage keeps its questions together.",
        tickets: ["PN-2210", "PN-2642", "PN-2645", "PN-2725"] },
      { area: "Assessment Builder", title: "Fewer lost or broken steps",
        detail: "You're asked before leaving unsaved work on most screens, including Add Items. Switching products opens the right one, and adding questions to an ELA assessment no longer crashes.",
        tickets: ["PN-2392", "PN-2664", "PN-2727"] },
      { area: "Assessment Builder", title: "Answer keys, print, and reports",
        detail: "Answer keys, printed copies, and reports match the new question types, and Drag and Drop answers are easier to see.",
        tickets: ["PN-2644", "PN-2523"] },
      { area: "Wiley", title: "Answer order and randomized values",
        detail: "Randomize question values per student is now a setting on Assessment Details. The correct answer is no longer always listed as A.",
        tickets: ["PN-2590", "PN-2429"] },
      { area: "Wiley", title: "Filter by category and see textbook numbers",
        detail: "On some Wiley titles, teachers can filter questions by category, such as End-of-chapter Problem, and some questions show their textbook number. The filter was checked on Fundamentals of Physics and Cutnell, and textbook numbers on Fundamentals of Physics.",
        tickets: ["PN-2601"] },
      { area: "Assessments", title: "Fewer accidental submissions",
        detail: "On tests with a Check Your Work page, students confirm before submitting or moving on, and see which questions are unanswered. The final Submit button is now centered, away from Next.",
        tickets: ["PN-2656", "PN-2269"] },
      { area: "Connections Reading", title: "Finished assignments show Completed",
        detail: "An assignment no longer stays In Progress after everything is submitted and graded.",
        tickets: ["PN-2632"] },
      { area: "Grading", title: "Grading view fits narrower windows",
        detail: "Question text is no longer cut off in narrower windows.",
        tickets: ["PN-2571"] }
    ],
    articles: [
      { title: "What's New in Perfection Next", note: "The December 27, 2026 entry covers this release.",
        url: "https://support.perfectionlearning.com/en/articles/18247074-what-s-new-in-perfection-next" },
      { title: "Build Your Own Assessment with the Assessment Builder", note: "New 12/28: Automatic and Manual, question types, Add Items, and printing. Updated 12/30: leaving before you save, and Wiley categories.",
        url: "https://support.perfectionlearning.com/en/articles/16775375-build-your-own-assessment-with-the-assessment-builder" },
      { title: "Options When a Student Needs to Redo or Fix Work", note: "Updated 12/28: how to use Reopen for Students.",
        url: "https://support.perfectionlearning.com/en/articles/18786441-options-when-a-student-needs-to-redo-or-fix-work" },
      { title: "Using the Interactive Edition", note: "Updated 12/28: the Submit This Page? message, reopened work, and past-due work in My Progress.",
        url: "https://support.perfectionlearning.com/en/articles/9921749-using-the-interactive-edition" },
      { title: "Creating an Assignment in Perfection Next", note: "Updated 12/28: past-due work moves from To Do to My Progress.",
        url: "https://support.perfectionlearning.com/en/articles/16978816-creating-an-assignment-in-perfection-next" },
      { title: "Using Reports in Perfection Next", note: "Updated 12/28: who counts in the Class Average and Group Average.",
        url: "https://support.perfectionlearning.com/en/articles/9631290-using-reports-in-perfection-next" },
      { title: "Wiley Assessment Builder: Frequently Asked Questions", note: "Updated 12/28: the randomize setting, answer order, and reopening work.",
        url: "https://support.perfectionlearning.com/en/articles/17720695-wiley-assessment-builder-frequently-asked-questions" },
      { title: "The Authentic AP Testing Experience", note: "Updated 12/28: the confirmation before submitting or leaving a section.",
        url: "https://support.perfectionlearning.com/en/articles/17253005-the-authentic-ap-testing-experience" },
      { title: "Signing in with Google (Google Classroom)", note: "Updated 12/28: what students see on To Do and in My Progress.",
        url: "https://support.perfectionlearning.com/en/articles/17666490-signing-in-with-google-google-classroom" }
    ],
    screenshots: [],
    faq: [
      { group: "Reopening work", items: [
        { q: "\"Can I reopen a student's work?\"",
          a: "Yes, if the student has submitted and the due date (or the end date with a Grace Period) hasn't passed. On the Dashboard, open the assignment's Actions menu and select Reopen for Students." },
        { q: "\"What happens to the student's score when I reopen?\"",
          a: "Answers and feedback stay, but all scores clear, including scores the teacher entered, and this can't be undone. After the student resubmits, grade any teacher-scored questions again." },
        { q: "\"The date has passed. What can I do?\"",
          a: "Create a new assignment for the students who need to redo the work." }
      ]},
      { group: "To Do and My Progress", items: [
        { q: "\"Where did the overdue assignments go?\"",
          a: "Past-due Interactive Edition and Fluency Lab work moved to My Progress, marked Incomplete. Students can't change their answers, but they can still submit what they have." }
      ]},
      { group: "Averages", items: [
        { q: "\"Why did my class average change?\"",
          a: "It now includes only work that is submitted and fully graded. Students who haven't submitted no longer count as 0." }
      ]},
      { group: "Assessment Builder", items: [
        { q: "\"I built an assessment and it's gone.\"",
          a: "Check whether they left before saving. Most screens, including Add Items, now ask \"Leave without saving?\" and Discard drops the assessment. Until the evening of 12/29, leaving Add Items from the Home link lost a new assessment without a warning (PN-2392)." },
        { q: "\"Why does my AP question say Standard: N/A?\"",
          a: "This is a display problem while choosing questions. The question is fine, and the code shows after the assessment is saved. A fix is in testing (PN-2444)." },
        { q: "\"The answer key shows a different DOK level than the question.\"",
          a: "Go by the level on the question. The answer key can show the wrong level or N/A. A fix is in testing (PN-2750)." }
      ]},
      { group: "Wiley", items: [
        { q: "\"How do I give each student different numbers?\"",
          a: "Check Randomize question values per student on Assessment Details. It works on questions that use randomized values, and it can't be changed once the assessment is assigned." },
        { q: "\"How do I find the end-of-chapter problems?\"",
          a: "On titles that have the Category filter, such as Fundamentals of Physics and Cutnell, check only End-of-chapter Problem under Category on Assessment Details. It's also under Edit criteria in Add Items, but use it there before saving (see Known issues, PN-2760). Not every Wiley title has categories." }
      ]}
    ],
    knownIssues: [
      { title: "Answer keys can show the wrong DOK level or N/A.", detail: "The question itself shows the right level. PN-2750." },
      { title: "AP question cards can show \"Standard: N/A\" while you choose questions.", detail: "The code shows after you save. PN-2444." },
      { title: "Measuring Up Insight: the message about standards with no questions can be wrong.", detail: "ELA can list a group heading that is covered, and Math shows no message. Check the standards on the Preview before you save. PN-2586." },
      { title: "Cutnell: some question cards don't show their category.", detail: "This affects questions that have a category but no textbook number. The Category filter still finds them. PN-2601." },
      { title: "Edit criteria doesn't keep your topics on a saved AP or Wiley assessment.", detail: "AP shows no topics, and Wiley shows none checked. Change your topics before you save. PN-2760." }
    ]
  },

  {
    id: "r26-6",
    label: "R26.6",
    status: "released",
    dates: "Released 12/13/2026",
    note: "Deployed over the weekend of 12/13. Verified on prod by QA: PN-48 (12/14), PN-2393 and PN-2530 (12/15), PN-2327, PN-2442, PN-2495, PN-2583, PN-2593 (U1996D only), PN-1403. PN-2058 (License information screens, deployed 12/13 about 11:14 PM PT) was checked on prod 12/14 with a District Admin account. PN-48 (one active session per user) was deployed 12/13 about 11:49 PM PT. A Development account is allowed concurrent sessions by design, so the first check with it did not see the earlier session end; QA confirmed it on prod with a customer-type teacher. PN-2393 and PN-2530 (Submit on past-due Incomplete work) were deployed 12/14 about 1:48 AM PT and confirmed on prod by QA in Interactive Edition, Fluency Lab, and Bluebook, then re-checked on the student and teacher sides in Interactive Edition. Not checked on prod: the Fluency Lab and practice exam teacher views. No product review or user testing is recorded for PN-48. Labeled R26-6 but shipped earlier: PN-2544 (Canvas sync, verified on prod 12/3). Moved out of R26.6: Assessment Builder Wiley answer order (PN-2429) and PLC Admin Impersonate User (PN-2072) - check their status before listing them.",
    summary: "District Admin passwords follow the same rule as other roles, the License screens have a Grade/Level column, Interactive Lesson opens in Connections Literature Course III, and Measuring Up students see their proficiency data. Students can now submit past-due Incomplete work, and each user has one active session at a time.",
    updated: "12/15/2026",
    contact: "Katrina Keay",
    changes: [
      { area: "Everyone", title: "One active session per user (auto-logout)",
        detail: "Signing in on a second device or browser ends the earlier session. Checked on prod by QA 12/14 with a customer-type teacher. Development accounts are allowed concurrent sessions by design.",
        tickets: ["PN-48"] },
      { area: "Admins", title: "School and District license information screens",
        detail: "The Manage Licenses page has a Grade/Level column in both the District Level and School Level views, with sort and filter. Product search works, and the School Level view has a School column and no School dropdown. Checked on prod 12/14 as a District Admin.",
        tickets: ["PN-2058"] },
      { area: "Assignments", title: "Submit on past-due Incomplete Interactive Edition and Fluency Lab work",
        detail: "After the due date (or the End Date when a Grace Period is on), students can't change their answers but can still submit what they have, even if partial or blank. Nothing is submitted automatically. Checked on prod by QA 12/15 in Interactive Edition, Fluency Lab, and Bluebook, and by Katrina on the student and teacher sides in Interactive Edition.",
        tickets: ["PN-2393", "PN-2530"] },
      { area: "eBooks", title: "HTML eBook reader",
        detail: "The HTML eBook reader is deployed. Wiley eText U1996D opens in it for teachers and students (checked on prod by QA 12/14). U1997D and U1998D were not shown in the QA check, and it has not been checked in other accounts.",
        tickets: ["PN-2593"] },
      { area: "Interactive Edition", title: "Interactive Lesson highlights and opens",
        detail: "The Interactive Lesson (T5325D) is highlighted when selected and opens instead of hanging. Checked on prod by QA.",
        tickets: ["PN-2583"] },
      { area: "Reports", title: "Proficiency data shows for students in a Measuring Up class",
        detail: "Students in a Measuring Up class who were missing proficiency data now see it. Checked on prod by QA.",
        tickets: ["PN-2495"] },
      { area: "Sign-in", title: "District Admin passwords follow the same rule as other roles",
        detail: "The District Admin password rule now matches School Admin, Teacher, and Student. Checked on prod by QA.",
        tickets: ["PN-2442"] },
      { area: "Text", title: "Grammar sweep round 2 copy fixes",
        detail: "Spelling and grammar fixes on teacher and student screens. Checked on prod by QA.",
        tickets: ["PN-2327"] },
      { area: "Internal", title: "PLC Admin user level",
        detail: "Internal user level for PLC Admin. Checked on prod by QA.",
        tickets: ["PN-1403"] }
    ],
    articles: [
      { title: "What's New in Perfection Next", note: "December 13, 2026 entry covers this release.", url: "https://support.perfectionlearning.com/en/articles/18247074-what-s-new-in-perfection-next" },
      { title: "Options When a Student Needs to Redo or Fix Work", note: "New help article, listed in the December 13 What's New entry.", url: "https://support.perfectionlearning.com/en/articles/18786441-options-when-a-student-needs-to-redo-or-fix-work" },
      { title: "Using the Interactive Edition", note: "Updated 12/15 for submitting after the due date.", url: "https://support.perfectionlearning.com/en/articles/9921749" },
      { title: "Creating an Assignment in Perfection Next", note: "Updated 12/15: Grace Period and submitting after the due date.", url: "https://support.perfectionlearning.com/en/articles/16978816" },
      { title: "Using Fluency Lab", note: "Updated 12/15: past-due behavior.", url: "https://support.perfectionlearning.com/en/articles/16223368" }
    ],
    screenshots: [],
    faq: [],
    knownIssues: [
      { title: "eBooks on the Samples site.",
        detail: "Jesse reported 12/13 that eBooks stopped working on the Samples site after the ebook server switchover on 12/11 (PN-446). Reassigned to Eugene; still open." }
    ]
  },

  {
    id: "r26-5",
    label: "R26.5",
    status: "released",
    dates: "Released 11/30/2026",
    note: "Live on prod (deployed overnight 11/29-11/30, about 2 AM CT on 11/30). Support Center articles below are published. The Roster Sync Delete District Configuration option (PN-2566) went out earlier, on 11/23, and was first used on 11/25. Moved to R26.6: PLC Admin Impersonate User with the DA/SA Stop impersonation fix (PN-2072), Assessment Builder Wiley answer order (PN-2429), and the license information fixes (PN-2058). Also deployed between R26.4 and R26.5 without a release label, not reviewed for this page: PN-2529, PN-2541, PN-2545, PN-2546, PN-2577, PN-2582 and several rostering support tickets.",
    summary: "Fluency reports show comprehension and say why a read has no score, and the Class Gradebook shows Fluency Lab reads by status. Downloaded answer keys show Graph Points answers, Download to Print shows Yes/No questions with Yes and No columns, and Item Analysis numbers multi-part questions 8 instead of 8A.",
    updated: "11/30/2026",
    contact: "Katrina Keay",

    changes: [
      { area: "Fluency Lab", title: "Fluency reports show comprehension and why a read has no score",
        detail: "The Class Fluency Report and Fluency Gradebook have a Comprehension column - the percent of Cold Read questions answered correctly (Warm Reads show N/A). Reads submitted as incomplete show Incomplete read, reads waiting for the teacher's review show Needs grading, and neither counts toward the WCPM, accuracy, fluency, and prosody averages. Show switches between Average, Latest Attempt, and Best Attempt. Reported for FL Connections Reading Grade 7.",
        tickets: ["PN-2504", "PN-2506"] },
      { area: "Fluency Lab", title: "Class Gradebook shows Fluency Lab reads by status",
        detail: "Fluency Lab reads are scored for fluency rather than graded like other assignments, so the Class Gradebook column header says Status only and the cells show a status icon instead of a percent or points. They don't count toward the Class Average. Selecting a student's Completed icon opens the graded read. On the Class Assignment Report, the analysis options in the Actions menu show Not available for these reads.",
        tickets: ["PN-2506"] },
      { area: "Fluency Lab", title: "Fluency and Prosody scores show as percents",
        detail: "Fluency and Prosody scores show as percents, and the grading view shows the prosody rubric total with its percent, for example 10/16 (63%).",
        tickets: ["PN-2504", "PN-2506"] },
      { area: "Assessments", title: "Downloaded answer keys show Graph Points answers",
        detail: "Download Answer Key now shows the answer for Graph Points questions (they printed as blank space). Checked on prod by QA 11/30. The Fill-in (Equation Editor) answers in the same ticket couldn't be reproduced on QA1, QA2 or prod (Jason, 11/16), so nothing changed there. Print Answer Key picks up this fix through PN-2337, which is still on QA1 - see Known issues.",
        tickets: ["PN-2522"] },
      { area: "Assessments", title: "Yes/No questions print with Yes and No columns",
        detail: "Download to Print PDFs from the Assessment Library show Yes/No questions with separate Yes and No columns instead of a broken layout.",
        tickets: ["PN-2116"] },
      { area: "Reports", title: "Item Analysis numbers multi-part questions 8, not 8A",
        detail: "In the Item Analysis report, multi-part questions show the question number only, for example 8 instead of 8A. Each part still has its own column. Checked on prod by QA 11/30.",
        tickets: ["PN-2547"] },
      { area: "Internal - Rostering", title: "Roster Sync can delete a district's integration configuration",
        detail: "Roster Sync > Integration Management has a Delete District Configuration option, shown only after Purging District Data is complete for that district. It removes the district's integration configuration so the district can be set up again (for example under a new partner) without a developer task. It doesn't purge roster data - Purging District Data still does that. First used 11/25 for a district with no active licenses, so it can re-sync with the Infinite Campus GUID as its ClassLink identifier. Donna confirmed 11/30 that PN Admin shows the district as not integrated. Duy's instructions: Rostering Purging District Data Guide (Confluence, SD space).",
        tickets: ["PN-2566", "PN-2420"] }
    ],

    articles: [
      { title: "Using Reports in Perfection Next", note: "Updated 11/30 - Fluency reports (Comprehension, Incomplete read and Needs grading labels, Latest and Best Attempt), Class Gradebook Status only for Fluency Lab reads, Class Assignment Report note, and new report screenshots with demo students", url: "https://support.perfectionlearning.com/en/articles/9631290-using-reports-in-perfection-next" },
      { title: "Using Fluency Lab", note: "Updated 11/30 - Reports Dashboard text, screenshots with clean names, and Good to Know and Tip callouts", url: "https://support.perfectionlearning.com/en/articles/16223368-using-fluency-lab" },
      { title: "What to Include When You Contact Technical Support", note: "New 11/30 - what to send Technical Support so they can find a problem faster (Customer Service collection)", url: "https://support.perfectionlearning.com/en/articles/18594968-what-to-include-when-you-contact-technical-support" },
      { title: "What's New in Perfection Next", note: "November 29, 2026 entry - the customer-facing summary of this release", url: "https://support.perfectionlearning.com/en/articles/18247074-what-s-new-in-perfection-next" }
    ],

    screenshots: [
      { area: "Fluency Lab", title: "Fluency reports show comprehension and why a read has no score",
        caption: "Class Fluency Report with the new Comprehension card and column, and Incomplete read in place of scores (demo class on prod, 11/30).",
        articles: [{ label: "Fluency reports", url: "https://support.perfectionlearning.com/en/articles/9631290-using-reports-in-perfection-next#h_dab6638860" }],
        shots: [
          { file: "img/r26-5/class-fluency-report-comprehension.png", label: "Class Fluency Report" }
        ] },
      { area: "Fluency Lab", title: "Fluency Gradebook labels",
        caption: "Fluency Gradebook showing Incomplete read and Needs grading in place of scores, with Show set to Best Attempt (demo class on prod, 11/30).",
        articles: [{ label: "Fluency Gradebook", url: "https://support.perfectionlearning.com/en/articles/9631290-using-reports-in-perfection-next#h_dab6638860" }],
        shots: [
          { file: "img/r26-5/fluency-gradebook-labels.png", label: "Fluency Gradebook" }
        ] }
    ],

    faq: [
      { group: "Fluency Lab", items: [
        { q: "\"Why doesn't my Fluency Lab read show a score in the Class Gradebook?\"",
          a: "Fluency Lab reads are scored for fluency rather than graded like other assignments, so the Class Gradebook shows their status. Select the Completed icon to open the graded read, or use the Class Fluency Report and Fluency Gradebook for scores." },
        { q: "\"A student's read says Incomplete read.\"",
          a: "The read was submitted as incomplete, so it has no fluency scores and doesn't count toward the class averages." },
        { q: "\"A student's read says Needs grading.\"",
          a: "The read is waiting for your review. Once you grade it, the scores show and count toward the averages." }
      ]},
      { group: "Answer keys", items: [
        { q: "\"My printed answer key is missing the Graph Points answer.\"",
          a: "Use Download Answer Key - it shows Graph Points answers since R26.5. The Print Answer Key fix is still in testing (PN-2337)." }
      ]}
    ],

    knownIssues: [
      { title: "Print Answer Key: Graph Points answers may still be blank.",
        detail: "Download Answer Key is fixed (PN-2522). Print uses the same path only after PN-2337, which is still on QA1 - inferred from the ticket comments, not checked on prod." },
      { title: "Item Analysis: Level 1 band label.",
        detail: "PN-2547 also reported Level 1 showing <50 instead of <65 on QA. The fix comments only cover the 8 vs 8A numbering - not confirmed whether the band label changed." },
      { title: "View Assessment: some questions show out of order.",
        detail: "Carried from R26.4. The fix is queued for QA2 (PN-2503)." },
      { title: "AP English practice exams: teacher views show AP History directions above the exam's own.",
        detail: "Carried from R26.4 - a fix is in progress (PN-2492). The essays are now numbered 1, 2, 3 on prod (PN-2493). The missing space after the number wasn't rechecked." },
      { title: "AP Literature Practice Exam I: poem line numbers run into the text.",
        detail: "Carried from R26.4. In question 1, lines 5 and 10 read \"5Within...\" and \"10Haunt...\"." },
      { title: "AP English Grading Assistant: some summaries are missing a word.",
        detail: "Carried from R26.4 - a fix is in progress (PN-2486)." },
      { title: "Downloaded test PDFs: stacked fractions in a bulleted list can overlap.",
        detail: "Carried from R26.4. The fix is approved for prod but not deployed yet (PN-2482)." },
      { title: "Stop impersonation logs you out (District and School Admins).",
        detail: "Carried from R26.2. Sign back in. The fix moved to R26.6 (PN-2072)." },
      { title: "Assessment Builder: Wiley answer choices list the correct answer first.",
        detail: "Carried from R26.4. The fix moved to R26.6 (PN-2429)." },
      { title: "AP U.S. History Assessment Library: broken logo for students.",
        detail: "Carried from R26.3. Cosmetic only - the fix is queued for QA2 (PN-2462)." },
      { title: "Interactive Edition: Text to Speech and Immersive Reader can play at the same time.",
        detail: "Carried from R26.4. Pause one before starting the other (PN-2534)." },
      { title: "JAWS: opening Immersive Reader announces \"Exit button\" before \"Play button\".",
        detail: "Carried from R26.4 (PN-2535)." }
    ]
  },
  {
    id: "r26-4",
    label: "R26.4",
    status: "released",
    dates: "Released 11/8/2026",
    note: "Live on prod (released overnight 11/8-11/9). Support Center articles below are published. Didn't make this release: the Assessment Builder usability fixes (PN-2392). The eBook Immersive Reader and Text to Speech toolbar change (PN-2396) went out separately on 11/9 - see the post-release fixes. The AP U.S. History one-prompt LEQ fix is live, but the updated practice exam items aren't on prod yet, so teachers won't see the change until they're moved (PN-2406). Moved to R26.5: DA/SA license screens cleanup, PLC Admin Impersonate User (with the DA/SA Stop impersonation fix), and the Assessment Builder question type filters and Wiley answer order.",
    summary: "Fixes for constructed responses that didn't save after pasting, downloaded test PDFs, part question numbering and Student Answers Time Spent, plus one password rule across Next. Reports and the Teacher Dashboard show an error with Retry instead of spinning forever, and AP English practice exam essays get Grading Assistant feedback instead of staying Pending (AP Lang question 1 was fixed after the release - see the 11/11 post-release fix).",
    updated: "11/11/2026",
    contact: "Katrina Keay",

    changes: [
      { area: "Post-release fix - 11/11", title: "AP Lang question 1 gets feedback",
        detail: "AP Lang Practice Exams I, II and III question 1 (synthesis) now get Grading Assistant feedback like questions 2 and 3 (Practice Exam I on 11/10, II and III on 11/11). Checked on prod 11/11: new essays got feedback within 10 minutes. Tiger Rock re-ran essays that were stuck Pending.",
        tickets: ["PN-2267"] },
      { area: "Post-release fix - 11/10", title: "Checkbox questions - students can check every choice",
        detail: "Students can now check as many choices as they want on checkbox questions such as \"Select all that apply\" and \"Select TWO.\" Before, they could only check as many choices as the question had correct answers, so on \"Select all\" questions it looked like the question wasn't working. Scoring is unchanged - checking more choices than the question asks for scores 0.",
        tickets: ["PN-2474"] },
      { area: "Post-release fix - 11/9", title: "eBook - Immersive Reader and Text to Speech in the toolbar",
        detail: "The Immersive Reader and Text to Speech buttons are now also in the eBook toolbar, so keyboard and screen reader (JAWS) users can Tab to them. The Immersive Reader icon on the page and the Text to Speech play button at the bottom are still there. After picking a section in Contents, focus moves to the Immersive Reader icon on that page, and the cover page has a screen reader label. Went out 11/9 after the release; checked on prod 11/10.",
        tickets: ["PN-2396"] },
      { area: "Students", title: "Constructed responses save after paste",
        detail: "Pasting an answer, deleting it and pasting again now saves. There's no paste lock and no teacher setting.",
        tickets: ["PN-2434", "PN-2363"] },
      { area: "Assessments", title: "Downloaded test PDFs",
        detail: "Download to Print keeps tests in portrait. Tables, dropdown options, fractions, answer boxes and multiple-choice checkboxes print cleanly.",
        tickets: ["PN-1720", "PN-2115", "PN-2117", "PN-2119", "PN-2132"] },
      { area: "Grading Assistant", title: "AP English practice exams get feedback",
        detail: "AP English Language and AP English Literature practice exam essays (Assessment Library) now get Grading Assistant feedback - likely score range, summary and rubric feedback - instead of staying Pending. Checked on prod: AP Lit and AP Lang questions 2 and 3 got feedback on 11/9, and AP Lang question 1 (synthesis) since the 11/11 post-release fix. Essays submitted before the release stay Pending.",
        tickets: ["PN-2267"] },
      { area: "Reports", title: "Reports show Retry instead of spinning",
        detail: "If a report doesn't load, the Proficiency Report, Gradebook, Assignment report and Teacher Dashboard stop the spinner and show \"We couldn't load this report. Please try again.\" (\"We couldn't load your assignments\" on the Dashboard) with a Retry button. Screen readers announce the message. A class with no data still shows No Data. Reported at Okeechobee.",
        tickets: ["PN-2347"] },
      { area: "Sign-in", title: "One password rule across Next",
        detail: "New and changed passwords need at least 6 characters with an uppercase letter, a lowercase letter and a number. Special characters are allowed, not required. Existing passwords keep working - nobody has to change theirs.",
        tickets: ["PN-2191"] },
      { area: "Fixes", title: "Fixes",
        detail: "Part questions are numbered correctly in Display Answers, Grade Assignment, View Assignment, View Student Work and Print Assessment (they repeated the previous question's number). A School Admin signing in through Clever no longer gets stuck on a loading spinner when switching teachers or classes. Student Answers shows Time Spent again. Passage line numbers indent correctly in the Insight ELA passage that was reported, answer key passages have a space after the paragraph number, and the Gray Owl passage font is normal size. A content fix for item 1022856.",
        tickets: ["PN-2470", "PN-2483", "PN-2408", "PN-2378", "PN-2377", "PN-2375", "PN-1450"] }
    ],

    articles: [
      { title: "How do I retrieve my password?", note: "Shows the new password rule (6+ characters, 1 lowercase, 1 uppercase, 1 number)", url: "https://support.perfectionlearning.com/en/articles/9614426-how-do-i-retrieve-my-password" },
      { title: "Using eBooks on Perfection Next", note: "Updated 11/11 - Immersive Reader and Text-to-Speech buttons in the eBook Toolbar, plus keyboard notes (PN-2396)", url: "https://support.perfectionlearning.com/en/articles/9742282-using-ebooks-on-perfection-next" },
      { title: "Accessibility Features with Immersive Reader", note: "Updated 11/11 - in an eBook, Immersive Reader is also in the eBook Toolbar (PN-2396)", url: "https://support.perfectionlearning.com/en/articles/10138683-accessibility-features-with-immersive-reader" },
      { title: "What's New in Perfection Next", note: "November 8, 2026 entry - the customer-facing summary of this release, including the eBook Toolbar buttons", url: "https://support.perfectionlearning.com/en/articles/18247074-what-s-new-in-perfection-next" }
    ],

    screenshots: [
      { area: "Post-release fix - 11/10", title: "Checkbox questions - students can check every choice",
        caption: "Students can check as many choices as they want. Here three are checked on a Select TWO question (Measuring Up Foundations Math, Grade 3, View as Student). Checking more than the question asks for still scores 0.",
        articles: [],
        shots: [
          { file: "img/r26-4/checkbox-select-two-three-checked.png", label: "Select TWO - three checked" }
        ] },
      { area: "Post-release fix - 11/9", title: "eBook - Immersive Reader and Text to Speech in the toolbar",
        caption: "Immersive Reader and Text-to-Speech are now also in the eBook Toolbar, to the right of Bookmarks. The icon on the page and the Play button at the bottom are still there.",
        articles: [{ label: "Using eBooks", url: "https://support.perfectionlearning.com/en/articles/9742282-using-ebooks-on-perfection-next#h_a39efb19ab" }],
        shots: [
          { file: "img/r26-4/ebook-toolbar-immersive-reader-tts.png", label: "eBook Toolbar" }
        ] },
      { area: "Grading Assistant", title: "AP English practice exams get feedback",
        caption: "Grading Assistant feedback on an AP Lang practice exam essay in Grade Assignment (prod, 11/11).",
        articles: [],
        shots: [
          { file: "img/r26-4/grading-assistant-ap-lang-feedback.png", label: "Grade Assignment - Grading Assistant Feedback" }
        ] },
      { area: "Sign-in", title: "One password rule across Next",
        caption: "The rule shows under Change Password (Account > Personal Information > Password).",
        articles: [{ label: "Password article", url: "https://support.perfectionlearning.com/en/articles/9614426-how-do-i-retrieve-my-password" }],
        shots: [
          { file: "img/r26-4/password-rule-change-password.png", label: "Change Password" }
        ] }
    ],

    faq: [
      { group: "Checkbox questions (post-release fix 11/10)", items: [
        { q: "\"Why did my student get 0 on a Select TWO question?\"",
          a: "They checked more choices than the question asks for. These questions only earn credit when the answer matches exactly. Since 11/10, students can check as many choices as they want, so this may come up more." }
      ]},
      { group: "Passwords", items: [
        { q: "\"Do I have to change my password?\"",
          a: "No. Existing passwords keep working. The new rule only applies when a password is created or changed: at least 6 characters with an uppercase letter, a lowercase letter and a number." },
        { q: "\"My new password won't save.\"",
          a: "Check it has at least 6 characters with an uppercase letter, a lowercase letter and a number. Special characters are fine but not required." }
      ]},
      { group: "Students", items: [
        { q: "\"My student pasted an answer and it didn't save.\"",
          a: "Fixed in R26.4 - pasting, deleting and pasting again now saves. Answers lost before the release don't come back." }
      ]},
      { group: "Reports", items: [
        { q: "\"My report says 'We couldn't load this report.'\"",
          a: "Click Retry. If it keeps happening, reload the page or try again in a few minutes, and contact support if it doesn't clear." }
      ]},
      { group: "eBook (post-release fix 11/9)", items: [
        { q: "\"Did the Immersive Reader button move?\"",
          a: "No - it's still on the page. Immersive Reader and Text to Speech are now also in the eBook toolbar, where keyboard and screen reader users can Tab to them." }
      ]},
      { group: "AP English Grading Assistant", items: [
        { q: "\"My AP Lang or AP Lit practice exam essays still say Pending.\"",
          a: "Essays submitted before R26.4 won't pick up feedback on their own. Essays submitted after the release get feedback in about 10 minutes, including AP Lang question 1 since the 11/11 post-release fix (essays that were stuck Pending were re-run)." }
      ]}
    ],

    knownIssues: [
      { title: "View Assessment: some questions show out of order.",
        detail: "Compared with the Answer Key, View Assessment lists some questions out of order (seen on Insight ELA Grade 3 Practice Test 1 with Constructed Response). Already on prod - a fix is logged (PN-2503)." },
      { title: "AP English practice exams: teacher views show AP History directions above the exam's own, and essay numbers have no space after them.",
        detail: "In Grade Assignment, Display Answers, View Assignment and View Students Work, AP Lang and AP Lit Section II open with the AP History directions (DBQ and LEQ) - seen on prod 11/11. The essays are now numbered 1, 2, 3, but read \"1.Write an essay...\". Students see only the exam's directions. Fixes logged (PN-2492, PN-2493)." },
      { title: "AP Literature Practice Exam I: poem line numbers run into the text.",
        detail: "In question 1 (the Santayana poem), lines 5 and 10 read \"5Within...\" and \"10Haunt...\" and aren't indented like the other lines. Students and teachers both see it. A fix is being requested." },
      { title: "AP English Grading Assistant: some summaries are missing a word.",
        detail: "For example \"needed to, resulting in...\". The score range and rubric feedback aren't affected. A fix is logged (PN-2486)." },
      { title: "Downloaded test PDFs: stacked fractions in a bulleted list can overlap.",
        detail: "Seen on Insight Math Grade 3 Practice Test 1, item 22. A fix is logged (PN-2482)." },
      { title: "Stop impersonation logs you out (District and School Admins).",
        detail: "Carried from R26.2. Sign back in. The fix moved to R26.5 (PN-2072)." },
      { title: "Assessment Builder: Wiley answer choices list the correct answer first.",
        detail: "In Step 2 (Select Questions), Wiley items such as Algebra & Trigonometry 5E show the correct choice as A and the correct dropdown option first. Students see their own shuffled order on new assignments. The fix moved to R26.5 (PN-2429)." },
      { title: "AP U.S. History Assessment Library: broken logo for students.",
        detail: "Carried from R26.3. Cosmetic only - a fix is requested (PN-2462)." },
      { title: "Interactive Edition: Text to Speech and Immersive Reader can play at the same time.",
        detail: "Starting one doesn't pause the other, so both read aloud at once. Pause one before starting the other. Logged with Jesse to decide whether it's a fix or an improvement (PN-2534)." },
      { title: "JAWS: opening Immersive Reader announces \"Exit button\" before \"Play button\".",
        detail: "Focus is on Play, which is correct, but JAWS reads Exit first, which can confuse screen reader users. Found while testing the eBook Toolbar fix. Logged (PN-2535)." }
    ]
  },
  {
    id: "r26-3",
    label: "R26.3",
    status: "released",
    dates: "Released 11/1/2026",
    note: "Live on prod. Support Center articles below are published. Didn't make this release (still in testing, release not set): AP U.S. History single-prompt LEQ fix, downloaded test PDF fix, constructed-response paste fix, Manage Licenses cleanup and Impersonate User. Screen reader (JAWS) fixes and the updated Assessment Builder are planned for R26.4.",
    summary: "Create Assignment shows the same options from any resource, with tooltips and a Learn more link. The login page says who Sign in with Google is for, and Forgot Password moved under the Password field. Also: Select Text shading on the Cambium-style test player and a Notebook fix. The RapidIdentity sign-in code for one district is out, but the switch hasn't happened yet.",
    updated: "11/2/2026",
    contact: "Katrina Keay",

    changes: [
      { area: "Assignments", title: "Create Assignment updates",
        detail: "Creating an assignment from an Interactive Edition or the Assessment Library shows the same options, including Weekdays, randomized order and Show feedback after first attempt (grayed out when the content has no feedback). Each option has a short tooltip, and a Learn more link opens the Creating an Assignment article. Allow students to review answers can be set to a number of days after the due date (after the end date when a Grace Period is on). With Weekdays selected, the start and due dates must be weekdays and the due time must be later than the start time. Grade 9 Benchmark sub-lessons now list in order.",
        tickets: ["PN-2061"] },
      { area: "Sign-in", title: "Login page - Sign in with Google",
        detail: "A line under Sign in with Google says it's only for schools that connected Google Classroom to Perfection Next, using a school Google account (not a personal Gmail). Forgot Password moved under the Password field.",
        tickets: ["PN-2446"] },
      { area: "Students", title: "Cambium-style test player - Select Text",
        detail: "Select Text choices in a passage have no gray shading until a student hovers over or selects them, like the real test.",
        tickets: ["PN-2334"] },
      { area: "Sign-in", title: "RapidIdentity sign-in for one district",
        detail: "Code out, switch pending - nothing changes for that district's users yet. Once the switch is scheduled with the district, they will sign in through RapidIdentity or Schoology, with classes, rosters and grades from Schoology.",
        tickets: ["PN-2380"] },
      { area: "Fixes", title: "Fixes",
        detail: "Notebook entries stay put when a teacher switches Reading Selection tabs in Grade Assignment. Admin Add Students, Add Teachers and Add School Administrators forms no longer suggest saved usernames.",
        tickets: ["PN-2346", "PN-2430"] }
    ],

    articles: [
      { title: "Creating an Assignment in Perfection Next", note: "Updated - matching options, tooltips, Weekdays rules, review-answer timing, new screenshots", url: "https://support.perfectionlearning.com/en/articles/16978816-creating-an-assignment-in-perfection-next" },
      { title: "Signing in with Google (Google Classroom)", note: "Updated - new login page and sign-in error section", url: "https://support.perfectionlearning.com/en/articles/17666490-signing-in-with-google-google-classroom" },
      { title: "How do I retrieve my password?", note: "Updated - Forgot Password moved under the Password field", url: "https://support.perfectionlearning.com/en/articles/9614426-how-do-i-retrieve-my-password" },
      { title: "Using Fluency Lab", note: "Updated - Record in gradebook as removed, review-answer options", url: "https://support.perfectionlearning.com/en/articles/16223368-using-fluency-lab" },
      { title: "Assignment and Grade Passback with Canvas", note: "Updated - Create Assignment screenshot, Save button", url: "https://support.perfectionlearning.com/en/articles/11871207-assignment-and-grade-passback-with-canvas" },
      { title: "Using Perfection Next with Schoology", note: "Updated - Save button", url: "https://support.perfectionlearning.com/en/articles/17666586-using-perfection-next-with-schoology" },
      { title: "Wiley Assessment Builder: Frequently Asked Questions", note: "New - live 10/27", url: "https://support.perfectionlearning.com/en/articles/17720695-wiley-assessment-builder-frequently-asked-questions" }
    ],

    screenshots: [
      { area: "Assignments", title: "Create Assignment updates",
        caption: "Create Assignment shows the same options wherever you start - weekdays only, randomized order, and when students can review answers, each with a tooltip.",
        articles: [{ label: "Creating an assignment", url: "https://support.perfectionlearning.com/en/articles/16978816-creating-an-assignment-in-perfection-next" }],
        shots: [
          { file: "img/r26-3/create-assignment-options.png", label: "Create Assignment - options" },
          { file: "img/r26-3/create-assignment-page.png", label: "Create Assignment - full page" }
        ] },
      { area: "Sign-in", title: "Login page - Sign in with Google",
        caption: "Sign in with Google is labeled for Google Classroom schools only, and Forgot Password sits under the Password field.",
        articles: [{ label: "Signing in with Google", url: "https://support.perfectionlearning.com/en/articles/17666490-signing-in-with-google-google-classroom" }],
        shots: [
          { file: "img/r26-3/login-sign-in-with-google.png", label: "Login page" }
        ] }
    ],

    faq: [
      { group: "Create Assignment", items: [
        { q: "\"I can't save the assignment with Weekdays checked.\"",
          a: "With Weekdays selected, the start and due dates must be weekdays and the due time must be later than the start time. Students can open the assignment on weekdays between those two times." },
        { q: "\"When will my students see their answers?\"",
          a: "It's set under Allow students to review answers. The default waits until everyone's work is graded. With a Grace Period on, Number of days counts from the End Date, not the due date." },
        { q: "\"Does random order mix up AP practice exam sections?\"",
          a: "No. Questions shuffle only within each sub-lesson, so the multiple choice, short answer and free response sections keep their order. Multi-part questions stay together." }
      ]},
      { group: "Sign-in", items: [
        { q: "\"Where did Forgot Password go?\"",
          a: "It's under the Password field now. It resets a Next password, not a Google password." },
        { q: "\"I clicked Sign in with Google and got 'There was an error signing you in.'\"",
          a: "Sign in with Google only works with a school Google Classroom account, at a school that connected Google Classroom to Next. A personal Gmail gets this error. Sign in with the Next username and password instead." }
      ]},
      { group: "Cambium-style test player", items: [
        { q: "\"I can't tell which text I can select.\"",
          a: "Select Text choices aren't shaded until the student hovers over them or selects one, like the real test. Have them hover over the text." }
      ]},
      { group: "RapidIdentity sign-in", items: [
        { q: "\"Did our sign-in change to RapidIdentity?\"",
          a: "Not yet. The code is out, but the switch from ClassLink hasn't been made - the district's users sign in the same way as before until it's scheduled with the district." }
      ]}
    ],

    knownIssues: [
      { title: "AP U.S. History: one-prompt Long Essay Questions still show Selected Prompt.",
        detail: "On practice exams, an LEQ with only one prompt still shows the Selected Prompt dropdown, and a student's View Results may not show the LEQ prompt. A fix is in testing (PN-2406)." },
      { title: "Stop impersonation logs you out (District and School Admins).",
        detail: "Carried from R26.2. Sign back in. A fix is in testing (PN-2072)." },
      { title: "Assessment Builder: Wiley answer choices list the correct answer first.",
        detail: "In Step 2 (Select Questions), Wiley items such as Algebra & Trigonometry 5E show the correct choice as A and the correct dropdown option first - that's the order Wiley sends. Students see their own shuffled order on new assignments. A fix is planned for R26.4 (PN-2429)." },
      { title: "AP U.S. History Assessment Library: broken logo for students.",
        detail: "Above the assignment title, students see a broken image icon and the text \"AP United States History Assessment Library.\" Cosmetic only - a fix is requested (PN-2462)." }
    ]
  },
  {
    id: "r26-2",
    label: "R26.2",
    status: "released",
    dates: "Released 10/25/2026",
    note: "Live on prod. Support Center articles below are published.",
    summary: "Admins with classes now land on the Class Dashboard and can create classes. Schools get two new settings - Teachers Can Add Students and Teachers Can Self-Register. Google Classroom schools can sign in with Google, and rostered account details are read-only. Test-player Text to Speech is now set per student (off by default), and Read sections end with Mark as Complete.",
    updated: "10/27/2026",
    contact: "Katrina Keay",

    changes: [
      { area: "Admins", title: "District and School Admins with classes",
        detail: "Admins with classes land on the Class Dashboard at login and can create and edit classes in their school or district. DAs get a school dropdown on Instructional Materials.",
        tickets: ["PN-1856", "PN-1778"] },
      { area: "Admins", title: "New Manage Schools settings",
        detail: "DAs and SAs can set Teachers Can Add Students and Teachers Can Self-Register for each school. Both default to On.",
        tickets: ["PN-1086", "PN-1921"] },
      { area: "Sign-in", title: "Sign in with Google",
        detail: "Teachers and students in Google Classroom schools can sign in with their Google account.",
        tickets: ["PN-2107"] },
      { area: "Sign-in", title: "Rostered accounts are read-only",
        detail: "Names, emails and class rosters that come from a roster sync can't be edited in Next.",
        tickets: ["PN-2277"] },
      { area: "Students", title: "Student accessibility options",
        detail: "The Text to Speech checkbox on Add/Edit Class is gone. Test-player Text to Speech is now set per student and is off by default.",
        tickets: ["PN-872"] },
      { area: "Assignments", title: "Read sections - Mark as Complete",
        detail: "Sections with nothing to answer (most Read sections and some unit openers) end with a Mark as Complete button. No pop-up. Sections with a question or response box still end with Submit.",
        tickets: ["PN-2379", "PN-2258"] },
      { area: "Fixes", title: "Fixes",
        detail: "Teachers can view student work in Read sections again. Show Answers keeps line breaks. The view mode stays selected between sub-lessons. Answer choices on randomized Algebra & Trigonometry 5E questions now shuffle for each student (new assignments only). Admin Add forms no longer fill in the admin's own login. Teachers in more than one school - a new class now goes to the school they switched to. Clicking an assignment title opens View Assignment - Grade Assignment is in the Actions menu. Multi-part questions with randomized values show the same numbers in the question as in its parts. Assignments no longer stay in To Do after a student submits every section. Fixed 10/26 after the release: My Progress no longer shows a completed Read section (or other no-point assignment) as Needs Grading.",
        tickets: ["PN-2258", "PN-2352", "PN-2348", "PN-2386", "PN-2308", "PN-2417", "PN-2405", "PN-2398", "PN-2427", "PN-2438"] }
    ],

    articles: [
      { title: "Getting Started for District Administrators", note: "Updated - Class Dashboard, classes, Manage Schools settings", url: "https://support.perfectionlearning.com/en/articles/16805856-getting-started-for-district-administrators" },
      { title: "Getting Started Guide for School Administrators", note: "Updated - classes, Manage Schools settings", url: "https://support.perfectionlearning.com/en/articles/16603361-getting-started-guide-for-school-administrators" },
      { title: "Signing in with Google (Google Classroom)", note: "New - signing in, no Next password, what can't be changed", url: "https://support.perfectionlearning.com/en/articles/17666490-signing-in-with-google-google-classroom" },
      { title: "Setting a Student's Immersive Reader Accessibility Options", note: "Updated - per-student Text to Speech", url: "https://support.perfectionlearning.com/en/articles/16992454-setting-a-student-s-immersive-reader-accessibility-options" },
      { title: "Using the Interactive Edition", note: "Updated - Mark as Complete on Read sections, Teachers Can Add Students off", url: "https://support.perfectionlearning.com/en/articles/9921749-using-the-interactive-edition" },
      { title: "Creating an Assignment in Perfection Next", note: "Updated - Mark as Complete on Read sections", url: "https://support.perfectionlearning.com/en/articles/16978816-creating-an-assignment-in-perfection-next" }
    ],

    screenshots: [
      { area: "Admins", title: "District and School Admins with classes",
        caption: "Admins with classes land on the Class Dashboard and can add classes. DAs pick a school on the dashboard, Add Class and Instructional Material.",
        articles: [{ label: "DA guide", url: "https://support.perfectionlearning.com/en/articles/16805856-getting-started-for-district-administrators" }, { label: "SA guide", url: "https://support.perfectionlearning.com/en/articles/16603361-getting-started-guide-for-school-administrators" }],
        shots: [
          { file: "img/r26-2/da-class-dashboard.png", label: "Class Dashboard - DA" },
          { file: "img/r26-2/sa-class-dashboard.png", label: "Class Dashboard - SA" },
          { file: "img/r26-2/da-add-class.png", label: "Add Class - DA" },
          { file: "img/r26-2/sa-add-class.png", label: "Add Class - SA" },
          { file: "img/r26-2/da-products-school-menu.png", label: "Instructional Material - DA school menu" }
        ] },
      { area: "Admins", title: "New Manage Schools settings",
        caption: "Teachers Can Add Students and Teachers Can Self-Register for each school. Both default to On.",
        articles: [{ label: "DA guide", url: "https://support.perfectionlearning.com/en/articles/16805856-getting-started-for-district-administrators" }, { label: "SA guide", url: "https://support.perfectionlearning.com/en/articles/16603361-getting-started-guide-for-school-administrators" }],
        shots: [
          { file: "img/r26-2/da-manage-schools.png", label: "Manage Schools - DA" },
          { file: "img/r26-2/sa-manage-schools.png", label: "Manage Schools - SA" }
        ] },
      { area: "Students", title: "Student accessibility options",
        caption: "Test-player Text to Speech is set per student under Assessment Player Options and is off by default.",
        articles: [{ label: "Accessibility Options", url: "https://support.perfectionlearning.com/en/articles/16992454-setting-a-student-s-immersive-reader-accessibility-options" }],
        shots: [
          { file: "img/r26-2/ir-03-accessibility-options-top.png", label: "Accessibility Options tab - teacher" },
          { file: "img/r26-2/ir-04-assessment-player-options.png", label: "Assessment Player Options" },
          { file: "img/r26-2/da-accessibility-options.png", label: "Accessibility Options - DA/SA" }
        ] },
      { area: "Assignments", title: "Read sections - Mark as Complete",
        caption: "Sections with nothing to answer end with Mark as Complete. No pop-up - the bar then shows the date and \"You marked this section complete.\"",
        articles: [{ label: "Using the Interactive Edition", url: "https://support.perfectionlearning.com/en/articles/9921749-using-the-interactive-edition" }],
        shots: [
          { file: "img/r26-2/ie-mark-complete-before.png", label: "Before" },
          { file: "img/r26-2/ie-mark-complete-after.png", label: "After" }
        ] }
    ],

    faq: [
      { group: "Sign in with Google and rostered accounts", items: [
        { q: "\"I clicked Sign in with Google and got 'There was an error signing you in.'\"",
          a: "Sign in with Google only works at Google Classroom schools connected to Next, with the school Google account. A personal Gmail, or a school that isn't connected, lands on this Edlink error page (400). Have them sign in with their Next username and password instead. Forgot password on the login page resets the Next password, not Google's." },
        { q: "\"I sign in with Google (or through Clever or Edlink) and can't change my password.\"",
          a: "They don't have a Next password - it's managed by their school's sign-in. The Password tab says \"Your password is managed by your school's sign-in.\" Perfection Learning can't reset it - send them to their district tech team." },
        { q: "\"I can't change my name or email.\" / \"I can't edit this student.\"",
          a: "Rostered accounts come from the school's roster sync, so changes are made in their SIS or roster system, not Next." },
        { q: "\"Do grades go back to Google Classroom?\"",
          a: "Grade passback to Google Classroom isn't part of this release." }
      ]},
      { group: "Teacher access settings (Manage > Schools)", items: [
        { q: "\"Add Students is grayed out.\"",
          a: "The school has Teachers Can Add Students turned Off, so the admin manages student accounts. The tooltip says \"Your school administrator manages student accounts.\" An admin can turn it On in Manage > Schools. Teachers can still reset student passwords, manage classes and set accessibility options." },
        { q: "\"The class code is gone.\" / \"Students can't join with a code.\"",
          a: "Same setting - class codes are off when Teachers Can Add Students is Off." },
        { q: "\"My access code doesn't work.\" / \"I can't register as a teacher.\"",
          a: "The school has Teachers Can Self-Register turned Off. The admin can add the teacher or turn it On. The admin's Invite Teachers window says registration is off and points to both options." },
        { q: "\"I can't change these settings.\"",
          a: "Settings are grayed out for rostered schools (\"Students come from your roster sync.\")." }
      ]},
      { group: "Admins", items: [
        { q: "\"My dashboard looks different.\"",
          a: "Admins with classes now land on the Class Dashboard instead of the license dashboard." },
        { q: "\"Clever staff can't get in.\"",
          a: "Staff synced from Clever come in inactive as Staff. A DA, an SA in the same school, or Perfection Learning can change them to Teacher or SA." }
      ]},
      { group: "Student accessibility", items: [
        { q: "\"My student lost Text to Speech on tests.\"",
          a: "The class checkbox is gone, and the old class setting didn't carry over. Turn it on per student: Manage > Students > student > Accessibility Options > Assessment Player Options > Text to Speech." },
        { q: "\"The Magnifier option is gone.\" / \"The zoom buttons disappeared.\"",
          a: "Magnifier was removed. Font Size now controls the test player's zoom - when it's off, the zoom buttons are hidden." }
      ]},
      { group: "Read sections", items: [
        { q: "\"Where's the 'I have completed reading' checkbox?\"",
          a: "Replaced by Mark as Complete. No pop-up - the bar shows the date and \"You marked this section complete.\"" },
        { q: "\"Why does Read show 0 points or Not Graded?\"",
          a: "Read sections aren't scored. The gradebook shows a check with 0 points." },
        { q: "\"Why does this section say Submit instead of Mark as Complete?\"",
          a: "Mark as Complete only shows on sections with nothing to answer. If a section has a question or response box (for example, the Connections Reading Grade 6 Unit 1 Opener asks students to write a definition of friend), it keeps Submit. Submit stays grayed out until the student answers." }
      ]},
      { group: "Assignments", items: [
        { q: "\"Clicking my assignment doesn't open grading anymore.\"",
          a: "Clicking the assignment title now opens View Assignment. To grade, open the Actions menu and select Grade Assignment." }
      ]}
    ],

    knownIssues: [
      { title: "Stop impersonation logs you out (District and School Admins).",
        detail: "Sign back in. A fix is in testing (PN-2072)." },
      { title: "Read assignments that were already stuck stay stuck.",
        detail: "This release fixes new completions only. Cleanup of older stuck assignments comes later." },
      { title: "Item Analysis answer-choice counts on randomized questions.",
        detail: "Because answer choices now shuffle per student, the per-choice counts for randomized questions can be misleading. Use Correct / Incorrect instead. A fix is in a separate ticket." }
    ]
  }
];

