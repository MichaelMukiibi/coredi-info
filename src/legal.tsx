import type { ReactNode } from 'react';
import { businessEmail, company, legalUpdated } from './site';

const Mail = () => <a href={`mailto:${businessEmail}`}>{businessEmail}</a>;

function Policy({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <article className="policy band">
      <h1>{title}</h1>
      <p className="note">Last updated {legalUpdated}</p>
      <p>{lead}</p>
      {children}
    </article>
  );
}

export const Privacy = () => (
  <Policy
    title="Privacy Policy"
    lead={`COREdi is run by ${company}. This page explains what personal data we handle, why, and what you can ask us to do with it. It covers this website, COREdi Education on the web and on phones, and COREdi Business pilots.`}
  >
    <h2>Who is responsible for your data</h2>
    <p>
      A school, study network or business decides which records go into COREdi and why. It is
      responsible for those records, and we handle them on its behalf. We are responsible for the
      data we collect ourselves, such as the emails you send us.
    </p>
    <p>
      If you are a learner, parent or guardian, your school is usually the quickest place to ask
      about a record. You can also write to us, and we will work with the school to answer you.
    </p>

    <h2>What we handle</h2>
    <h3>COREdi Education</h3>
    <ul>
      <li>
        Accounts: name, role, workspace, and an email address or phone number. Passwords are stored
        in scrambled form, so we can’t read them.
      </li>
      <li>Learners: name, learner code, class, and the guardians linked to them.</li>
      <li>
        Schoolwork: question papers, photos and scans of answer scripts, typed answers, marks,
        teachers’ feedback and results.
      </li>
      <li>A history of who changed or approved marks.</li>
      <li>
        Use of COREdi: which screens are opened, what is pressed, and whether it worked. “How we
        measure use” below explains this.
      </li>
    </ul>
    <h3>COREdi Business pilots</h3>
    <ul>
      <li>The names of the people invited to join.</li>
      <li>
        The books, forms, receipts and spreadsheets the business adds, the questions it asks, and
        any personal data written in them.
      </li>
    </ul>
    <h3>This website</h3>
    <ul>
      <li>Your email address and message, if you write to us.</li>
      <li>
        Counts of visits, and basic technical details such as the type of browser. This count uses
        no cookies.
      </li>
    </ul>

    <h2>Why we use it</h2>
    <ul>
      <li>To read pages, suggest marks, prepare results and answer questions about records.</li>
      <li>To sign people in and show each person only what their role allows.</li>
      <li>To keep COREdi secure, fix problems and reply to you.</li>
      <li>To see which parts of COREdi Education are used, and which are confusing or broken.</li>
    </ul>
    <p>
      We do this because the school or business has asked us to, because you have agreed, or because
      the law requires it. We don’t sell personal data or use it for advertising. If we ever want to
      use scripts or records for something else, such as improving how COREdi reads handwriting, we
      will ask the school or business first.
    </p>

    <h2>Learners and children</h2>
    <p>
      Many learners are under 18. Before adding a child’s records, the school or study network must
      have the consent of a parent or guardian, or another basis that the law allows. A parent or
      guardian can ask to see a child’s records, or to have them corrected or deleted. The school
      should also tell them that we measure use of the website.
    </p>

    <h2>Suggested marks</h2>
    <p>
      Software reads the handwriting and suggests marks. A teacher checks each script and approves
      the marks before results are published. If you think a mark is wrong, ask the school to look
      at the script again.
    </p>

    <h2>How we measure use</h2>
    <p>
      We record how COREdi Education is used, with the help of a company called PostHog. On the
      website this starts at the sign-in page and covers everyone, including learners and guardians.
      The records show the screens opened, the buttons pressed, the forms changed or sent, whether
      an action worked, and the type of device and browser.
    </p>
    <p>
      They leave out names, email addresses, phone numbers, learner codes, answers, marks, file
      names and anything you type. We do not record a video of your screen.
    </p>
    <ul>
      <li>
        Before you sign in: the records carry a random number that belongs to one browser tab.
      </li>
      <li>
        Learners and guardians: the records also carry their role and a code for their workspace,
        but no code for the person. We don’t build a profile of them, but in a very small workspace
        the records could still point to one person.
      </li>
      <li>
        Teachers, administrators and coordinators: the records also carry a code that stands for the
        person. The code does not show who they are, but we can link it to their account.
      </li>
      <li>
        Our own server also records when teachers, administrators and coordinators sign in, are
        active on a day, add a question paper, publish an assessment or send a batch of scripts, on
        the website or in the phone app.
      </li>
      <li>
        Your browser connects to PostHog directly, so PostHog receives your internet address. We ask
        it not to keep the address or use it to work out where you are.
      </li>
    </ul>
    <p>
      There is no setting to turn this off. If you have a question or an objection, write to{' '}
      <Mail />, and we will answer you.
    </p>

    <h2>Who else sees it</h2>
    <ul>
      <li>
        People in the same school or business, as far as their role allows. Learners and guardians
        see their own published results.
      </li>
      <li>
        Companies that provide our hosting, database, file storage, email and handwriting reading.
        They receive only what their part of the work needs. For reading, that includes images of
        the pages.
      </li>
      <li>PostHog, which stores the records of use described above.</li>
      <li>Authorities, where the law requires it.</li>
    </ul>
    <p>
      Some of these companies keep or process data outside Uganda. Where that happens, the law asks
      for protection at least equal to Uganda’s, or for consent. Write to us if you want to know
      which companies are involved for your school or business.
    </p>

    <h2>How long it is kept</h2>
    <p>
      Records are kept while the school or business uses COREdi, or for as long as it has agreed
      with us. Deleting an assessment does not delete the scans of its scripts. We keep those so
      that a learner’s work is not lost by mistake, until the school asks us to delete them. When a
      school or business leaves, it can ask for its records to be deleted.
    </p>

    <h2>How it is protected</h2>
    <p>
      Data is encrypted while it travels between your device and COREdi. Scans saved in the phone
      app are encrypted on the phone. Each school’s records are kept apart from every other
      school’s. No system is perfectly safe. If someone gets access to personal data without
      permission, we will tell the school or business and the Personal Data Protection Office.
    </p>

    <h2>Cookies and storage on your device</h2>
    <p>
      COREdi Education uses one cookie to keep you signed in, for up to 24 hours. Your browser also
      remembers display choices, such as the theme. To measure use, it also keeps a number for each
      tab, which normally goes when you close the tab. We use no advertising cookies.
    </p>

    <h2>Your rights</h2>
    <p>Under Uganda’s Data Protection and Privacy Act, 2019, you can ask us to:</p>
    <ul>
      <li>tell you what personal data we hold about you, and who has received it;</li>
      <li>correct or delete data that is wrong, out of date or no longer needed;</li>
      <li>stop using your data in a way that causes you harm or distress;</li>
      <li>have a person look again at a decision made only by software.</li>
    </ul>
    <p>
      Write to <Mail />. We may need to check who you are first. We answer requests to see your data
      within 30 days, and objections within 14 days. If you are not satisfied, you can complain to
      the Personal Data Protection Office of Uganda.
    </p>

    <h2>Changes and contact</h2>
    <p>
      We will update this page when COREdi changes, and change the date at the top. We will tell
      schools and businesses directly about important changes. For any question about privacy, write
      to {company} at <Mail />.
    </p>
  </Policy>
);

export const Terms = () => (
  <Policy
    title="Terms of Use"
    lead={`These terms are between you and ${company}, which runs COREdi. They apply when you use this website, COREdi Education or COREdi Business. If you use COREdi for a school or business, you accept them on its behalf. If you don’t agree with them, please don’t use COREdi.`}
  >
    <h2>Your account</h2>
    <ul>
      <li>Give correct details, and keep your password to yourself.</li>
      <li>Schools and businesses decide who joins their workspace and what each person can do.</li>
      <li>
        Tell your school or business, or us, straight away if someone else may be using your
        account.
      </li>
      <li>Learners under 18 use COREdi through their school, or with a parent or guardian.</li>
    </ul>

    <h2>Records you add</h2>
    <p>
      Your records stay yours. You let us store, copy and process them only as needed to run COREdi
      for you. You must have the right to add them, including any consent the law requires for
      personal data and for children. Our <a href="/privacy">Privacy Policy</a> explains how we
      handle personal data.
    </p>
    <p>Keep the original papers for as long as your own rules or the law require.</p>

    <h2>Check what COREdi reads</h2>
    <p>
      COREdi can misread handwriting, and its suggested marks and answers can be wrong. A teacher
      must check and approve marks before they are published. A business should check an answer
      against the lines it came from before relying on it.
    </p>

    <h2>Fair use</h2>
    <p>You agree not to:</p>
    <ul>
      <li>break the law, or add records you have no right to share;</li>
      <li>look at, change or copy records that you are not allowed to see;</li>
      <li>try to get around security, overload COREdi or disturb other people’s use of it;</li>
      <li>copy or resell COREdi, or take it apart to build a competing product.</li>
    </ul>

    <h2>Pilots</h2>
    <p>
      COREdi Business, and some features of COREdi Education, are offered as pilots. They may
      change, have faults or stop. Any separate pilot agreement we sign with you comes before these
      terms where the two differ.
    </p>

    <h2>Fees</h2>
    <p>
      We agree any fees with the school or business before they apply. This website is free to use.
    </p>

    <h2>Availability</h2>
    <p>
      We work to keep COREdi running, but we can’t promise that it will never be interrupted or free
      of errors. We may need to pause it for repairs or security.
    </p>

    <h2>Our work</h2>
    <p>
      The COREdi name, logo, software and design belong to {company} or to those who license them to
      us. Using COREdi does not give you ownership of them.
    </p>

    <h2>Our responsibility</h2>
    <p>
      As far as the law allows, we are not responsible for losses we could not reasonably have
      foreseen, or for losses caused by results or answers that were not checked as these terms ask.
      Nothing here limits rights or responsibilities that the law does not allow us to limit.
    </p>

    <h2>Ending your use</h2>
    <p>
      You can stop using COREdi at any time. We may suspend an account that breaks these terms or
      puts other people’s data at risk, and we will give a reason and, where we can, a warning
      first. After an account ends, the school or business can ask for a copy of its records or for
      their deletion.
    </p>

    <h2>Law, changes and contact</h2>
    <p>
      The laws of Uganda apply to these terms, and its courts decide any dispute we can’t settle by
      talking. If we change the terms, we will update this page and its date, and tell schools and
      businesses directly about important changes. Write to us at <Mail />.
    </p>
  </Policy>
);
