# A5
## Authors
Names: Natalie McDonald , Davin Makris

Emails: nmcdona1@uci.edu ,  dxmakris@uci.edu 

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
We used Ionic Angular


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
We use the Ionic/Angular packages. They can all be installed through 'npm install' while in the health-app directory and the app can be launched with "ionic serve --open" while in the health-app directory. 


3. How long, in hours, did it take you to complete this assignment?
Combined: ~20 hours


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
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
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

*/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.



9. pages.
We have 3 pages:
    1. A symptoms page where users can log what symptoms they are experienceing and when they experienced them. 
    2. A doctors page where users can log appointments they have with doctors, as well as view a list of reputable endometriosis surgeons.
    3. A calendar where users can view the logs submitted by the other 2 pages. 

10. interactive feature(s).
    1. A state filter for the Doctors in the doctor page, accessible through dropdown menu. 
    2. A dynamically generated calendar that can be scrolled month to month. 
    3. A calendar filter that hides all but a single specified kind of logged data, accessible through dropdown menu.
    4. Text boxes with save buttons for users to log appointments with preset or custom doctors, as well as symptoms in a few set categories or custom ones.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

We utilized indexedDB to store stringified json data to the user's local device. By storing this data locally, the user's appointments and symptoms will last far beyond a single web access. This allows the user to reliably make an appointment months in advance and still have the info stored for when the time is relevant. 


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.


