// Each guide is an ordered list of safe steps, easiest first.
export const GUIDES = [
  {
    id: 'slow', icon: '🐢', title: 'My PC is slow',
    steps: [
      { t: 'Restart the PC', d: 'Use Start > Power > Restart (not Shut down). This clears many temporary problems.' },
      { t: 'Find what is using the power', d: 'Press Ctrl + Shift + Esc to open Task Manager. Click the CPU, Memory and Disk columns to sort. If one app uses most of it and you do not need it, select it and click End task.' },
      { t: 'Stop apps starting with Windows', d: 'In Task Manager open the Startup apps tab. Right-click apps you do not need at once (chat, music, update helpers) and choose Disable.' },
      { t: 'Free up disk space', d: 'Open Settings > System > Storage. Aim to keep at least 15% of the drive free. Use Temporary files and Storage Sense to clean up, and uninstall programs you no longer use.' },
      { t: 'Install Windows updates', d: 'Open Settings > Windows Update > Check for updates. Install everything, then restart.' },
      { t: 'Run a virus scan', d: 'Open Windows Security > Virus & threat protection > Scan options > Full scan.' },
      { t: 'Check the drive type', d: 'In Task Manager > Performance > Disk, if the disk sits at 100% often and it says HDD, the PC will feel slow. Replacing it with an SSD is the biggest upgrade. Tell IT.' },
    ],
  },
  {
    id: 'net', icon: '🌐', title: 'No internet',
    steps: [
      { t: 'Check another device', d: 'Try your phone on the same Wi-Fi. If it also has no internet, the problem is the router or your provider, not this PC.' },
      { t: 'Toggle Wi-Fi and Airplane mode', d: 'Turn Airplane mode on, wait 10 seconds, then turn it off. Make sure Wi-Fi is on.' },
      { t: 'Restart the router', d: 'Unplug the router (and modem) for 30 seconds, plug it back in, and wait 2 to 3 minutes for the lights to settle.' },
      { t: 'Restart the PC', d: 'A full restart often fixes a stuck network adapter.' },
      { t: 'Run the network troubleshooter', d: 'Settings > Network & internet > Status > Network troubleshooter, and follow the prompts.' },
      { t: 'Forget and rejoin the Wi-Fi', d: 'Settings > Network & internet > Wi-Fi > Manage known networks > select your network > Forget. Then connect again with the password.' },
      { t: 'Reset the network stack', d: 'Open Windows Terminal as administrator and run: netsh winsock reset, then ipconfig /flushdns. Restart the PC.' },
      { t: 'Contact your internet provider', d: 'If other devices also fail after a router restart, call your provider and report the router light colours.' },
    ],
  },
  {
    id: 'print', icon: '🖨️', title: "Printer won't print",
    steps: [
      { t: 'Check the basics', d: 'Printer is on, has paper and ink or toner, shows no error light, and the USB cable or Wi-Fi connection is in place.' },
      { t: 'Clear the print queue', d: 'Settings > Bluetooth & devices > Printers & scanners > your printer > Open print queue. Cancel all stuck documents.' },
      { t: 'Set it as the default printer', d: 'In Printers & scanners, select your printer and choose Set as default. Also confirm it is not set to Use printer offline.' },
      { t: 'Restart the Print Spooler', d: 'Press Win + R, type services.msc, find Print Spooler, right-click and choose Restart.' },
      { t: 'Restart printer and PC', d: 'Turn the printer off for 30 seconds, then on. Restart the PC.' },
      { t: 'Remove and add the printer again', d: 'Remove the printer in Printers & scanners, then choose Add device. If it fails, install the latest driver from the maker website.' },
    ],
  },
  {
    id: 'sound', icon: '🔇', title: 'No sound',
    steps: [
      { t: 'Check volume and mute', d: 'Click the speaker icon near the clock. Make sure the volume is up and not muted. Check any physical volume knob or button on speakers or headphones.' },
      { t: 'Pick the right output', d: 'Click the arrow next to the volume slider and choose the correct speakers or headphones.' },
      { t: 'Unplug and replug', d: 'Remove speakers, headphones or the HDMI/USB cable and plug them in again, or try another port.' },
      { t: 'Run the audio troubleshooter', d: 'Settings > System > Sound > Troubleshoot common sound problems.' },
      { t: 'Restart Windows Audio', d: 'Press Win + R, type services.msc, right-click Windows Audio and choose Restart.' },
      { t: 'Update or reinstall the audio driver', d: 'Right-click Start > Device Manager > Sound, video and game controllers > right-click your device > Update driver.' },
    ],
  },
  {
    id: 'screen', icon: '🖥️', title: 'Screen is black or blank',
    steps: [
      { t: 'Check power and cable', d: 'Make sure the monitor is on and its light is lit. Re-seat the cable at both ends and check the monitor input (HDMI, DisplayPort).' },
      { t: 'Wake the display', d: 'Press any key or move the mouse. On a laptop, press Win + Ctrl + Shift + B to restart the graphics driver.' },
      { t: 'Change the display mode', d: 'Press Win + P and choose Duplicate or PC screen only.' },
      { t: 'Try another monitor or cable', d: 'If another screen works, the first monitor or cable is faulty.' },
      { t: 'Force a restart', d: 'Hold the power button for 10 seconds until it turns off, then start it again.' },
    ],
  },
  {
    id: 'freeze', icon: '🥶', title: 'Freezing or crashing',
    steps: [
      { t: 'Wait two minutes', d: 'Sometimes Windows is busy and recovers on its own.' },
      { t: 'Close the stuck app', d: 'Press Ctrl + Shift + Esc, select the app marked Not responding, and click End task.' },
      { t: 'Force a restart if needed', d: 'If nothing responds, hold the power button for 10 seconds. Save work more often afterwards.' },
      { t: 'Install updates', d: 'Settings > Windows Update > Check for updates, and update your graphics driver too.' },
      { t: 'Repair system files', d: 'Open Windows Terminal as administrator and run: sfc /scannow. Wait until it finishes, then restart.' },
      { t: 'Check for overheating', d: 'Make sure vents are not blocked and fans spin. Dust inside is a common cause. Tell IT if it keeps happening.' },
    ],
  },
  {
    id: 'power', icon: '🔌', title: "PC won't turn on",
    steps: [
      { t: 'Check power', d: 'Try another wall socket and cable. For a desktop, check the switch on the back of the power supply.' },
      { t: 'Laptop: check the charger light', d: 'Charge for at least 30 minutes with the original charger, then try to turn it on.' },
      { t: 'Unplug everything', d: 'Remove USB devices, printers, and extra monitors. Hold the power button for 30 seconds, then try again.' },
      { t: 'Listen and look', d: 'Note any lights, beeps or fan noise. This helps IT find the cause.' },
    ],
  },
  {
    id: 'peripheral', icon: '⌨️', title: 'Keyboard or mouse not working',
    steps: [
      { t: 'Check batteries, cable and receiver', d: 'Replace the batteries in wireless devices. Plug the USB cable or receiver in firmly, and make sure the device switch is on.' },
      { t: 'Try another USB port', d: 'Use a different USB port, preferably one on the back of a desktop PC. Avoid unpowered hubs.' },
      { t: 'Restart the PC', d: 'You can use the keyboard shortcut Win, then the arrow keys and Enter, or hold the power button if nothing responds.' },
      { t: 'Laptop touchpad: check it is on', d: 'Look for a touchpad key on the F row (often with a small hand icon) and press it. Also open Settings > Bluetooth & devices > Touchpad and switch it on.' },
      { t: 'Reinstall the device', d: 'Right-click Start > Device Manager. Find the device (look for a yellow warning icon), right-click it and choose Uninstall device, then restart. Windows will set it up again.' },
      { t: 'Test it on another PC', d: 'If it fails there too, the keyboard or mouse itself is broken and needs replacing.' },
    ],
  },
  {
    id: 'bluetooth', icon: '🎧', title: 'Bluetooth will not connect',
    steps: [
      { t: 'Check Bluetooth and Airplane mode', d: 'Open Settings > Bluetooth & devices and make sure Bluetooth is on. Make sure Airplane mode is off.' },
      { t: 'Charge it and enter pairing mode', d: 'Charge the device (headphones, speaker, mouse) and hold its Bluetooth button until the light flashes.' },
      { t: 'Remove it and pair again', d: 'In Settings > Bluetooth & devices, select the device and choose Remove device. Then choose Add device > Bluetooth and pair it fresh.' },
      { t: 'Restart the PC', d: 'This clears many stuck Bluetooth problems. Turn the device off and on too.' },
      { t: 'Run the Bluetooth troubleshooter', d: 'Settings > System > Troubleshoot > Other troubleshooters > Bluetooth > Run.' },
      { t: 'Update the Bluetooth driver', d: 'Right-click Start > Device Manager > Bluetooth > right-click your adapter > Update driver.' },
    ],
  },
  {
    id: 'storage', icon: '💾', title: 'Disk is full',
    steps: [
      { t: 'See what is using space', d: 'Open Settings > System > Storage. It shows which categories (apps, photos, temporary files) use the most.' },
      { t: 'Delete temporary files', d: 'In Storage, open Temporary files, tick Temporary files, Recycle Bin and Downloads you no longer need, then choose Remove files.' },
      { t: 'Empty the Recycle Bin', d: 'Deleted files still use space until the Recycle Bin is emptied.' },
      { t: 'Uninstall apps you do not use', d: 'Settings > Apps > Installed apps. Sort by size and remove what you no longer need.' },
      { t: 'Move photos and videos', d: 'Copy big photo and video folders to an external drive or cloud storage, check they opened properly, then delete them from the PC.' },
      { t: 'Turn on Storage Sense', d: 'In Settings > System > Storage, switch on Storage Sense so Windows cleans up automatically.' },
    ],
  },
  {
    id: 'browser', icon: '🌍', title: 'Browser slow or full of pop-ups',
    steps: [
      { t: 'Close extra tabs and restart the browser', d: 'Too many tabs slow things down. Close them all and reopen the browser.' },
      { t: 'Check your extensions', d: 'Open the browser Extensions page. Remove any extension you do not recognise or no longer use.' },
      { t: 'Stop spammy notifications', d: 'In browser Settings > Privacy > Site settings > Notifications, remove any site you do not trust.' },
      { t: 'Clear the cache', d: 'Press Ctrl + Shift + Delete, choose Cached images and files, and clear them.' },
      { t: 'Update the browser', d: 'Open the browser menu > Help > About and let it update, then restart it.' },
      { t: 'Run a virus scan', d: 'Open Windows Security > Virus & threat protection > Scan options > Full scan.' },
    ],
  },
  {
    id: 'camera', icon: '📷', title: 'Camera or microphone not working in calls',
    steps: [
      { t: 'Check the physical switches', d: 'Look for a camera shutter, a mute button or a microphone key on the laptop (often on the F row). Unmute headsets.' },
      { t: 'Check app permissions', d: 'Settings > Privacy & security > Camera (and Microphone). Make sure access is on, including for desktop apps.' },
      { t: 'Choose the right device inside the call app', d: 'Open the call app settings and select the correct camera and microphone from the list.' },
      { t: 'Close other apps using the camera', d: 'Only one app can use the camera at a time. Close other call or recording apps.' },
      { t: 'Unplug and replug, then restart', d: 'For a USB webcam or headset, plug it in again or use another USB port. Then restart the PC.' },
      { t: 'Update the driver', d: 'Right-click Start > Device Manager > Cameras (or Audio inputs) > right-click your device > Update driver.' },
    ],
  },
];
