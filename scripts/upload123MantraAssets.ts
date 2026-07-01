// scripts/upload123MantraAssets.ts

import { initializeApp, cert, getApps, type ServiceAccount } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import fs from "fs";
import path from "path";
import serviceAccount from "../serviceAccountKey.json" with { type: "json" };

if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
    storageBucket: "mantra-b5907.firebasestorage.app",
  });
}

const bucket = getStorage().bucket();
const db = getFirestore("mantra123");

const LOCAL_ASSET_ROOT = path.resolve("123mantra-specification/assets");

const assets = [
  // Branding
  ["asset-01-logo-primary", "branding/01-logo-primary.png", "image/png"],
  ["asset-02-logo-white", "branding/02-logo-white.png", "image/png"],
  ["asset-03-favicon", "branding/03-favicon.png", "image/png"],
  ["asset-04-og-image", "branding/04-open-graph-image.png", "image/png"],

  // Hero
  ["asset-05-mobile-hero", "hero/05-hero-mobile.png", "image/png"],
  ["asset-06-desktop-hero", "hero/06-hero-desktop.png", "image/png"],

  // CTA
  ["asset-07-final-cta-illustration", "illustrations/07-cta-illustration.png", "image/png"],

  // Concepts
  ["asset-08-logo-concepts", "concepts/08-logo-concepts.png", "image/png"],
  ["asset-09-colour-palettes", "concepts/09-colour-palettes.png", "image/png"],
  ["asset-10-homepage-concepts", "concepts/10-homepage-concepts.png", "image/png"],

  // Portfolio
  ["asset-21-waterproofing-thumbnail", "portfolio/21-project-waterproofing.png", "image/png"],
  ["asset-22-homeopathy-thumbnail", "portfolio/22-project-homeopathy.png", "image/png"],
  ["asset-23-body-station-thumbnail", "portfolio/23-project-body-station.png", "image/png"],
  ["asset-24-bearings-thumbnail", "portfolio/24-project-bearing-and-bearings.png", "image/png"],
  ["asset-25-ram-co-thumbnail", "portfolio/25-project-ram-and-co.png", "image/png"],
  ["asset-29-mukramin-thumbnail", "portfolio/26-project-mukramin.png", "image/png"],

  // Avatars
  ["asset-26-janardhana-avatar", "avatars/26-avatar-janardhana-rao.png", "image/png"],
  ["asset-27-doctor-avatar", "avatars/27-avatar-dr-mallikarjun-rao.png", "image/png"],
  ["asset-28-jacky-avatar", "avatars/28-avatar-jacky.png", "image/png"],
] as const;

async function upload123MantraAssets() {
  console.log("📁 Asset root:", LOCAL_ASSET_ROOT);
  console.log("🪣 Storage bucket:", bucket.name);

  for (const [assetId, relativePath, contentType] of assets) {
    const localPath = path.join(LOCAL_ASSET_ROOT, relativePath);
    const storagePath = `123mantra/${relativePath}`;

    if (!fs.existsSync(localPath)) {
      console.warn(`⚠️ Missing: ${localPath}`);
      continue;
    }

    console.log(`⬆️ Uploading ${assetId} → ${storagePath}`);

    await bucket.upload(localPath, {
      destination: storagePath,
      metadata: {
        contentType,
        cacheControl: "public, max-age=31536000",
      },
    });

    const file = bucket.file(storagePath);

    await file.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${storagePath}`;

    await db.doc(`assets/${assetId}`).set(
      {
        id: assetId,
        storagePath,
        downloadUrl: publicUrl,
        contentType,
        updatedAt: FieldValue.serverTimestamp(),
        isActive: true,
      },
      { merge: true }
    );

    console.log(`✅ Uploaded: ${assetId}`);
    console.log(`   ${publicUrl}`);
  }

  console.log("\n🎉 All assets uploaded successfully.");
}

upload123MantraAssets().catch((error) => {
  console.error("❌ Asset upload failed");
  console.error(error);
  process.exit(1);
});
