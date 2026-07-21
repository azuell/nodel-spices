# VNC Viewer Button

A dashboard button that opens RealVNC Viewer to the IP address stored in a node event.

*Requires RealVNC Viewer*

<img src="../.readme-imgs/vnc-dashboard.png" alt="VNC button screenshot" width="300">

## Setup

1. Copy `js/custom.js` into your node's `content` folder. (Optional: For the logo, also copy `css/custom.css` and `img/vnc-logo.png`)
2. Reference the js (and optional css) in `<pages>` in `index.xml`:
   ```xml
   <pages title='Dashboard' js='js/custom.js' css='css/custom.css'>
   ```
3. Add the button, renaming `event` to your actual event:
   ```xml
   <button class='vnc-connect' event='My Device ipAddress'></button>
   ```
4. Bind the event in the Nodel UI:

   <img src="../.readme-imgs/ip-binding.png" alt="Nodel bindings screenshot" width="500">
5. Restart node
