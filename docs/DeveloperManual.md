
# Developer Manual

## Installation Instructions

1. Clone the GitHub repository.
2. Open the project folder in VS Code.
3. Make sure Node.js and npm are installed
4. Run the following command in your terminal to install the dependencies:

    npm install

5. Create a .env file in the main project directory
6. Put these environmental variables in there

    SUPABASE_URL= your supabase url
    SUPABASE_KEY= your supabase key
    WEATHERSTACK_KEY= your weatherstack key

A Supabase database and a Weatherstack API account are needed

The supabase database needs a table called favorites to store saved locations and activities. The table has four columns: id (bigint), city (text), activity (text), and created_at (timestamptz).


It also has to have select and insert permissions to retrieve and save the information in the database. 

## Running the Application

Run this command command from the main project directory:

    npm start

The app will be available at:

    http://localhost:3000

The application uses Nodemon to automatically restart the server when changes are made

## API Endpoints

### GET /weather

Retrieves current weather information for a specified city using the Weatherstack API

Example:

    /weather?city=College%20Park

This returns weather information including temperature, humidity, wind speed, precipitation, and weather conditions.

### GET /favorites

This retrieves all saved locations and activities from the Supabase database.

### POST /favorites

This adds a new favorite location and activity to the Supabase database.

Example:

    {
        "city": "College Park",
        "activity": "Volleyball"
    }

## Testing

There weren't any automated tests made for this app. Manual testing was done using Insomnia and a web browser.

The following was tested:

- Retrieving weather information
- Retrieving saved favorites
- Adding new favorites
- Calculating activity suitability scores
- Displaying weather warnings
- Displaying the activity chart
- Empty search input validation
- Navigation between pages
- Vercel deployment

## Known Limitations

- The application depends on Weatherstack API availability and request limits (100 requests/month)
- Activity suitability scores are based on basic weather conditions and aren't professional or official safety recommendations
- Saved favorites are shared because the app doesn't have individual accounts
- The application only displays current weather information
- The layout is designed for desktop browsers

## Future Development

- Add user accounts and personal favorites
- Allow users to remove saved favorites
- Add more outdoor activities
- Include hourly and weekly weather forecasts
- Improve activity recommendation calculations
- Improve the mobile layout

## Deployment

The app is deployed using Vercel. The GitHub repository is connected to Vercel, which allows updates to be deployed when changes are pushed.

The environment variables have to also be configured in the Vercel project settings.
