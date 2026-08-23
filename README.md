
   ## Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).
   ## Why did the backend use a NoSQL MongoDB database?

   # An HTML and express app versus an SPA (single page application)both serve front end and backend functionality for a user. They both can handle data and routing to different web pages. The difference between using express as the server with HTML for the application would be geared for a more simpler website for more static information. The server helps an HTML website exist on the web, but when it comes to more complex and dynamic application, it is best to move towards a SPA. When there are many updates that can be involved with the application, like a travel sight, I want to be able to manage the changes dynamically. Updating the app can be managed in a few places rather than with HTML, changes would have to be updated in many areas. As I progressed building the app, I needed to add authentication and access which would be managed by the express server and the database. It is more secure in this way rather than having HTML and javascript to handle a feature like this. In the app, the data that is being served on the front end is s=using JSON and MongoDB supports a similar format for this structure. The type of data being used isn't strict data because most of it is strings, so a strict schema doesn't have to be used. 

## Functionality

    ## How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?
    Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.

# JSON handles data in objects and allows Javascript to interact with the data to get all information or certain pieces of information to use on the front end or backend of the application. The JSON file initiates with pre set data which is good for testing to make sure that information is being displayed in the manner that I want to see it in the application. As building the app progresses, the code is refactored into using a trips.ts file which holds the same JSON structure. This same file can be called on and used to get certain parts of the data and used in certain components of the SPA. Within the SPA, loops can be used in order to repeat information in the trips.ts file without having to call the data repeatedly.

## Testing

    ## Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.

    # Testing should not be done at the end of building the app and should be verified in increments to verify the application is producing the results expected. While building the app it is important to verify that when a route is called, that it is going to that route in order to make sure it is displaying the correct information. Different data exists for different routes whether it is information from a database or UI features of the component. The app uses services to handle the methods that gets a single trip, all trips, and and updates the trips. These are all separated because of security features in place that allow one to add, update, or delete based on being authenticated. The routes can all be managed by a routes page which points a route, and then a controller executes the function on what happens when that route is called.

## Reflection

    How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?

    This course has helped reinforce the detail in building full stack applications, especially in a world of AI that promotes "vibe coding". The skills that I learned further is making sure schemas are being used in order to be specific about the type of data that I am interacting with. This helps to make sure there isn't incorrect data being filtered in or out. I also have become more comfortable with understand the design and how every function is separated into pieces that do a single task, rather than have a function or component handle many. This helps troubleshooting and structure of the app for myself or other developers. Angular is not my preferred choice, but has reinforced why this framework is so powerful because of all the features that exist within it to build and include a DB and security with more ease. 
