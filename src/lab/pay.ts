// Arnaud taps "Pay with mobile money". In what order do the lines print?

export async function payClicked( //asyn means that this function executes asynchronously and returns a promise.
    log: (line: string) => void 
): Promise<void> {
  
    log("tap: pay"); //log function: This record s the first operation

  setTimeout(() => log("timer: show spinner"), 0); //This schedules a callback to execute as a task after the current JavaScript execution and higher-priority microtasks allow it.
  
  queueMicrotask(() => log("microtask: disable button")); // This schedule a microtask.
  
  await Promise.resolve(); //This pauses the synchronous function until the promise resolves.
  //The remaining part of the asynchrounos function continues as a microtask.
  
  log("after await: request sent"); 
  
  Promise.resolve().then(() => log("then: receipt drafted")); //this schedules another microtask.
  
  log("handler: end"); //This executes immediately after the previous statement.
}
