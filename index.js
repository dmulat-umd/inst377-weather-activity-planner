const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/favorites', async (req, res) => {
  console.log('Attempting to get all favorites');

  const { data, error } = await supabase.from('favorites').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when retrieving favorites',
    });
  } else {
    res.json(data);
  }
});

app.post('/favorites', async (req, res) => {
  console.log('Attempting to add favorite');

  const city = req.body.city;
  const activity = req.body.activity;

  if (!city || !activity) {
    res.statusCode = 400;
    res.json({
      message: 'City and activity are required',
    });
    return;
  }

  const { data, error } = await supabase
    .from('favorites')
    .insert([
      {
        city: city,
        activity: activity,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when saving your favorite',
    });
  } else {
    res.json(data);
  }
});


app.get('/weather', async (req, res) => {
  const city = req.query.city;

  if (!city) {
    res.status(400).json({
      message: 'City is required',
    });
    return;
  }

  try {
    const response = await fetch(
      `https://api.apilayer.net/weatherstack/current?access_key=${process.env.WEATHERSTACK_KEY}&query=${encodeURIComponent(city)}&units=f`
    );

    const data = await response.json();
    console.log(response.status);
    console.log(data);

    if (!response.ok || data.error) {
      res.status(502).json({
        message: 'Unable to retrieve weather data',
      });
    } else {
      res.json(data);
    }
  } catch (error) {
    res.status(500).json({
      message: 'An error occurred when retrieving weather',
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
