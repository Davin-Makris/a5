# A5

## Authors

Names: Natalie McDonald , Davin Makris

Emails: nmcdona1@uci.edu ,  dxmakris@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics

NOTE: Our website is a women's health website specifically for endometriosis. The features are thus tailored to those living with this disease. For example, the doctors page shows a list of real life vetted endometriosis specialists and surgeons sorted by state in the US. Women with other conditions such as adenomyosis, PMOS, or more can still use this website reliably to track their symptoms and doctor's appointments, but doctors who deal with these conditions specifically may not be shown. 



1. What framework(s) did you use?
We used Ionic Angular



1. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
We use the Ionic/Angular packages. They can all be installed through 'npm install' while in the health-app directory and the app can be launched with "ionic serve --open" while in the health-app directory.



1. How long, in hours, did it take you to complete this assignment?
Combined: \~20 hours



1. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
We relied on docs for implementing much of the angular components.
https://ionicframework.com/docs/components

We had some css issues that were addressed using these links.
https://forum.ionicframework.com/t/variables-scss-seems-to-be-ignored-after-upgrading-from-ionic-6-to-7-to-8/246028

https://stackoverflow.com/questions/52465154/ionic-4-angular-how-to-self-dismiss-a-modal

We also used the tabs demo project as starter code, as described in this article.
https://ionic.io/docs/enterprise-starter/create

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
We did not discuss this project with any other individuals.



## Requirements

### Overall

6. How many assignment points do you believe you completed (replace the \*'s with your numbers)?

11/10

* 1/1 Styling
* 1/1 Re-used Component
* 1/1 Multiple pages
* 2/2 Interactivity
* 3/3 Advanced feature
* 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
* 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling

7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.



We wanted the website's theming to match with other women's health apps, which include colors such as pink and cream. The exact colors I used are:

&#x09;page background #D6999F

&#x20; 	card background #DFD4CE

&#x20; 	text #000000 (pure black)

&#x20; 	button background #B082A1

&#x20; 	dropdown background: #C7B3A9

&#x20; 	toast background #7DCFF2

These pass WCAG AA standards when used with small black text, and WCAG AAA standards when used with large black text. For the font we used Nunito (https://fonts.google.com/specimen/Nunito?preview.layout=grid) from Google Fonts. We went with a Sans-Serif to be easier to read, and we also felt that this font has a more professional feel to it, similar to other medical organizations. All buttons, cards, toasts and other UI components have consistent styling across pages so users do not have to re-learn new styling every time they switch pages. Rounded edges are applied to most UI elements to give the website a softer feel. 



### Part 2: Basic features

In a couple of sentences each, describe your app's ...

8. re-usable components.

&#x09;Our main re-usable component is the navigation bar at the bottom of the page for every page. Additionally, the header format is consistent across pages and the card for both Custom Symptoms and Custom Appointments are reused. Despite not being reused in our page, the calendar is a component that we made and can be reused without having to copy+paste the code.  

1. pages.
We have 3 pages:

   1. A symptoms (1:25) page where users can log what symptoms they are experiencing and when they experienced them.
   2. A doctors (2:48) page where users can log appointments they have with doctors, as well as view a list of real reputable endometriosis surgeons in the US. 
   3. A calendar (0:44) where users can view the logs submitted by the other 2 pages.
2. interactive feature(s).

   1. A state filter for the Doctors in the doctor page, accessible through dropdown menu.
   2. A dynamically generated calendar (1:11) that can be scrolled month to month.
   3. A calendar filter (0:58) that hides all but a single specified kind of logged data (such as only appointments or only a certain symptom), accessible through dropdown menu.It automatically populates with any custom symptoms as well.
   4. Text input boxes with save buttons for users to log appointments with preset or custom doctors, as well as symptoms in a few common categories or custom ones.
   5. Toasts that give updates to the user letting them see if their data was successfully saved, as well as letting them undo any actions they want to cancel
   6. Modals (1:34) (specifically for date and time) allow the user to enter in extra information without clogging the whole UI design



### Part 3: Advanced feature

11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

We utilized indexedDB to store stringified json data to the user's local device. By storing this data locally, the user's appointments and symptoms will last far beyond a single web access. This allows the user to reliably make an appointment months in advance and still have the info stored for when the time is relevant. For appointment data, we save the doctor's name and appointment datetime, and for symptom data we save the category (pain, fatigue, etc), severity, and datetime. This data is extremely valuable when trying to seek an endometriosis diagnosis, since having proof of recurring chronic symptoms over a long period of time is a major indicator.  



### Part 4: Design \& accessibility

12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.



We focused on the UX design for our website. The first principle we followed was to make sure that users could easily undo actions. Each button triggers a toast that allows the user to cancel their last action. On top of having some of the most common data easily available (such as common symptoms like pain or fatigue) we also allow the user to enter in their own custom data if needed. We enforced restrictions on this data, where users can only enter numbers into input fields that require numbers, and can only input real dates and times into datetime fields. All colors and card designs are used consistently, and the colors for buttons and toasts are unique, so they are not confused with anything else. UX design matters for any website, but is increasingly important for ours given that endometriosis is a chronic condition that often causes brain fog and fatigue, on top of severe pain and other symptoms that lead to an increasingly poor quality of life. Making the design intuitive and easy to use was a priority since our users may be in a poor state when using our website and don't have the energy or bandwidth to try to learn a complex UI design, or to try and figure out how to log data. We wanted to avoid frustration and confusion so users don't have to worry about logging their data and can do it simply and quickly. 

