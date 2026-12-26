// To add a project: put its images in images/, copy one { ... } block below, and edit it.
// "id" must be unique (letters, numbers, hyphens). Any section you leave out is hidden.
window.PROJECTS = [
{
  id: "idss",
  name: "Intelligent Decision Support System",
  summary: "A Streamlit dashboard that analyzes sales files and is designed to forecast future sales, in English and Arabic. Team project.",
  tools: ["Python","Streamlit","pandas","NumPy","Plotly","Prophet"],
  github: "https://github.com/dev-belal-Waleed/Intelligent-Decision-Support-System-IDSS",
  images: [
    {src:"images/analysis.jpg", caption:"Summary figures and sales trend (generated sample data)"},
    {src:"images/seasonality.jpg", caption:"Seasonality and distribution charts (generated sample data)"}
  ],
  overview: "A university project by a team of four students. A user uploads sales records and gets interactive analysis in one dashboard.",
  problem: "Sales files are hard to read as raw rows, and planning by intuition is unreliable. The dashboard turns the records into charts and summaries that support decisions.",
  objectives: ["Analyze historical sales and seasonal patterns","Forecast future sales trends","Serve Arabic and English users","Let managers export results"],
  workflow: ["Upload a CSV or Excel file","Choose date and sales columns","Clean rows and total sales per date","Explore the analysis","Set up a forecast","Download forecast as CSV"],
  how: "The app is one Python file, app.py. pandas reads the file, converts dates, drops rows missing a date or sales value and groups sales by date. Plotly draws the charts. Outliers are found with the interquartile range method. Forecasting uses Prophet with a chosen number of days and a flexibility setting.",
  features: ["English and Arabic interface","Suggested date and sales columns","Daily to yearly trend views with a moving average","Seasonality, distribution, outlier and growth analysis","Data quality report and written insights"],
  learned: ["Preparing raw business data for analysis","Building interactive dashboards in Python","Presenting one interface in two languages","Working on a shared project in a team"],
  limits: "In the current code, forecast generation stops with a settings error, the LSTM option is not implemented, and the forecasting section appears under the analysis tab."
}
];
