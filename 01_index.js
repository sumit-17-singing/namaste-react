// nested html structure inside react 
/* <div id  = "parent">

    <div id = "child">

        <h1>"sumit thakur"</h1>

    </div>

</div> */

const parent = React.createElement(
    "div",
    {id: "parent"},
    React.createElement(
        "div",
    {id: "child"},
    React.createElement("h1",{},"sumit thakur")
    )
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent)