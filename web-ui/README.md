# Web UI Button

A dashboard button that opens a web page at the IP address stored in a node event. Useful for screens, projectors and other devices that have a Web based user interface at their IP address.

<img src="../.readme-imgs/webui-dashboard.png" alt="Web UI button screenshot" width="300">

## Setup

1. Copy `js/custom.js` and `css/custom.css` into your node's `content` folder.
2. Reference the js and css in `<pages>` in `index.xml`:
   ```xml
   <pages title='Dashboard' js='js/custom.js' css='css/custom.css'>
   ```
3. Add the button, renaming `event` to your actual event:
   ```xml
   <button class='web-connect btn-primary' event='My Device ipAddress'></button>
   ```
4. Bind the event to the node's IP address in the Nodel UI:

   <img src="../.readme-imgs/ip-binding.png" alt="Nodel bindings screenshot" width="500">
5. Restart node.
