# Firebase Setup Guide for Swee App

## Prerequisites
- A Google account
- Android Studio (for generating SHA-1 key)

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name your project: "Swee" (or any name you prefer)
4. Disable Google Analytics (optional for this app)
5. Click "Create project"

## Step 2: Add Android App to Firebase

1. In Firebase Console, click the Android icon to add Android app
2. Register your app with these details:
   - **Android package name:** `com.swee` (match this with your app)
   - **App nickname:** Swee
   - **Debug signing certificate SHA-1:** (see below how to get this)

### Get SHA-1 Certificate

Run this command in your project directory:

```bash
cd android && ./gradlew signingReport
```

Look for the SHA-1 under `Variant: debug` and copy it.

3. Download the `google-services.json` file
4. Place it in `/home/kelvin/Desktop/Swee/android/app/google-services.json`

## Step 3: Configure Android Project

The app is already configured for Firebase! These files have been set up:
- `android/build.gradle` - Google Services classpath
- `android/app/build.gradle` - Firebase plugin

Just make sure the `google-services.json` file is in place.

## Step 4: Set Up Firebase Services

### A. Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Start in **test mode** (for development)
4. Choose a location closest to you
5. Click "Enable"

#### Create Collections

Create these collections in Firestore:

**1. `gallery` collection:**
- Click "Start collection"
- Collection ID: `gallery`
- Add sample document:
  ```json
  {
    "id": "photo1",
    "url": "photos/photo1.jpg",
    "uploadedAt": 1234567890,
    "order": 1
  }
  ```

**2. `quotes` collection:**
- Collection ID: `quotes`
- Add sample documents:
  ```json
  {
    "text": "You are my today and all of my tomorrows.",
    "type": "romantic",
    "author": "Leo Christopher",
    "addedAt": 1234567890
  }
  ```

**3. `music` collection:**
- Collection ID: `music`
- Add sample document:
  ```json
  {
    "title": "Perfect",
    "artist": "Ed Sheeran",
    "audioUrl": "music/perfect.mp3",
    "duration": "4:23",
    "addedAt": 1234567890,
    "order": 1
  }
  ```

### B. Firebase Storage

1. In Firebase Console, go to **Storage**
2. Click "Get Started"
3. Start in **test mode**
4. Click "Done"

#### Create Folder Structure

In Storage, create these folders:
- `photos/` - for photo files
- `music/` - for audio files

### C. Cloud Messaging (for notifications)

1. In Firebase Console, go to **Cloud Messaging**
2. Note down your **Server Key** (you'll need this later)

## Step 5: Configure Security Rules

### Firestore Rules

Go to Firestore > Rules and set:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all documents
    match /{document=**} {
      allow read: if true;
      allow write: if false; // Only you can write via console
    }
  }
}
```

### Storage Rules

Go to Storage > Rules and set:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow read access to all files
    match /{allPaths=**} {
      allow read: if true;
      allow write: if false; // Only you can upload via console
    }
  }
}
```

## Step 6: Update App Configuration

Edit `/home/kelvin/Desktop/Swee/src/config/firebase.ts`:

```typescript
export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY', // From google-services.json
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

Get these values from your `google-services.json` file:
- `apiKey` → `client[0].api_key[0].current_key`
- `projectId` → `project_id`
- `messagingSenderId` → `project_number`
- `appId` → `client[0].client_info.mobilesdk_app_id`

## Step 7: Upload Content

### Upload Photos

1. Go to Storage > photos/
2. Click "Upload file"
3. Upload your 50 photos
4. After upload, right-click each file → "Get download URL"
5. Update Firestore `gallery` collection with:
   - filename
   - download URL
   - order (1-50)

### Upload Music

1. Go to Storage > music/
2. Upload your song files (MP3 format recommended)
3. Update Firestore `music` collection with song details

### Add Quotes

1. Go to Firestore > quotes collection
2. Click "Add document"
3. Add your romantic quotes and personal messages

## Step 8: Build and Test

1. Rebuild the app:
   ```bash
   cd android && ./gradlew clean && cd ..
   npm run android
   ```

2. Test that:
   - Photos load in Gallery
   - Quotes display properly
   - Music list shows songs

## Content Management Tips

### Adding New Photos
1. Upload to Firebase Storage > photos/
2. Add document to Firestore > gallery with:
   ```json
   {
     "url": "photos/newphoto.jpg",
     "uploadedAt": Date.now(),
     "order": 51
   }
   ```

### Adding New Quotes
1. Go to Firestore > quotes
2. Add document with:
   ```json
   {
     "text": "Your quote here",
     "type": "personal",
     "addedAt": Date.now()
   }
   ```

### Adding New Songs
1. Upload to Firebase Storage > music/
2. Add document to Firestore > music with song info

## Notifications Setup (Future)

To enable push notifications:

1. Get FCM Server Key from Firebase Console > Project Settings > Cloud Messaging
2. Implement Cloud Functions to send notifications when content is added
3. Or manually send via Firebase Console > Cloud Messaging > New notification

## Troubleshooting

### App crashes on startup
- Check that `google-services.json` is in the correct location
- Verify package name matches in Firebase and `android/app/build.gradle`

### Can't fetch data
- Check Firestore rules allow read access
- Verify internet connection
- Check Firebase Console > Firestore for data

### Images not loading
- Check Storage rules allow read access
- Verify file paths in Firestore match Storage
- Check download URLs are correct

## Security Notes

- The current setup allows public read access (app users only)
- Write access is disabled - only you can add content via console
- For production, implement proper authentication
- Keep your `google-services.json` private

## Cost Estimates

Firebase free tier (Spark Plan) includes:
- **Firestore:** 1 GB storage, 50K reads/day
- **Storage:** 5 GB storage, 1 GB/day downloads
- **Cloud Messaging:** Unlimited

For a single-user app, this is more than enough!

## Next Steps

1. Create Firebase project
2. Download and add `google-services.json`
3. Upload initial content (photos, music, quotes)
4. Test the app
5. Enjoy! 💙

---

**Need Help?** Check [Firebase Documentation](https://firebase.google.com/docs)
