# Assignment 3 - CRUD Operation

Latest commit is the project plan doc. 

render link: https://assignment-3-crud-operation-8gzk.onrender.com/workouts

## Citations

I followed the class demo to connect to MongoDB. When i ran into connection issues, ChatGPT helped me by loading my connection string from .env with dotenv in the assignment 3 instructions.

I asked ChatGPT for help when my MongoDB connection wasnt working, Bootstrap wasnt loading, and port 3000 was already in use. I also used it to troubleshoot the Delete button and confirmation message on my Workouts page.

Bootstrap: https://getbootstrap.com/
Montserrat font: https://fonts.google.com/specimen/Montserrat

I reused the colors, gradients, and styling from my Assignments 1 and 2 stylesheets and adjusted them to work within the Workout Tracker for Assignment 3.

I did not use any code from external online sources. I only used the professors lectures and class demos. 

## Course Examples

I used the Mean stack development powerpoint to help me set up Express and EJS in config - app.js. Where I set my views folder, loaded the css and other files from public, and connected to the Workouts route. I followed the CRUD Part 1 demo to build my Workouts page. I used the professors book list as a example for getting the workouts in routes - workout.js and showing each one as a row in list.ejs.

I used the MongoDB PowerPoint to set up the schema in models - workout.js for the exercise name, date, sets, reps, and weight. 

## Pages

Header — Contains the Workout Tracker title and navigation links to Home and Workouts.

Footer — Contains the copyright information.

Home — Introduces the Tracker and explains how to enter, save, and review workouts. also includes a Log Your Workouts button for easy access.

Workouts — Displays your saved exercises, dates, sets, reps, and weights lifted. you can edit or delete an entry in this tab.

Add Workout — Contains a form for entering and saving your new workout/exercises.

Edit Workout — Opens the workout with its details already filled in so the user can make changes and save them.

## Colour Scheme

I used the same neutral colour palette as my Assignment 1, 2 portfolio. The palette came from Adobe Color: https://color.adobe.com/explore?q=Neutral+Palette

I chose these colours because the muted shades are easy on the eyes and work well together.
The main colours are #65695B, #C0C4B7, #8A9EAB, #4C6170, #2B3E54, and #EBE6DC.

I used a cream background with dark blue text and headings. The header and footer has a blue, grey and olive gradient with white text. The home page boxes have an off-white background and thin black borders. I used Montserrat to keep the font consistent with Assignment 1 and 2.