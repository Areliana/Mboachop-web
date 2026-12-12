// Remember which vendor Clarisse opened last, if the browser lets us.
//Storage key
const KEY = "mboachop:last-vendor"; //Defines the name under which the vendor ID will be stored.

//Remember the last vendor
export function rememberVendor( //This function save the vendor ID
    id: string, storage = localStorage
): void {//This allowa us to supply a diffenrent storage object during testing.
  
    try {
    storage.setItem(KEY, id); //Saves the vendor ID in the localstorage.

  } catch { //Do nothing if storage is unavailable
    // storage full, blocked or disabled: the app still works, it forgets
  }
}

//Retrieve the last vendor
export function lastVendor(
    storage = localStorage
): string | undefined {

  try {
    
    return storage.getItem(KEY) ?? undefined;
  
  } catch {

    return undefined;
  }
}
