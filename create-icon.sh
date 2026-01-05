#!/bin/bash

# Create JK app icon with royal blue background
# This script creates icons for all Android densities

ICON_COLOR="#4169E1"  # Royal blue
TEXT_COLOR="#FFFFFF"  # White

# Install ImageMagick if needed
# sudo apt-get install imagemagick

# Create icons for different densities
# mdpi: 48x48
# hdpi: 72x72
# xhdpi: 96x96
# xxhdpi: 144x144
# xxxhdpi: 192x192

create_icon() {
    local size=$1
    local output=$2

    convert -size ${size}x${size} xc:"$ICON_COLOR" \
        -gravity center \
        -pointsize $(($size / 3)) \
        -font "DejaVu-Sans-Bold" \
        -fill "$TEXT_COLOR" \
        -annotate +0+0 "JK" \
        -bordercolor "$ICON_COLOR" \
        -border 0 \
        "$output"
}

echo "Creating JK app icons..."

create_icon 48 "android/app/src/main/res/mipmap-mdpi/ic_launcher.png"
create_icon 72 "android/app/src/main/res/mipmap-hdpi/ic_launcher.png"
create_icon 96 "android/app/src/main/res/mipmap-xhdpi/ic_launcher.png"
create_icon 144 "android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png"
create_icon 192 "android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png"

# Also create round icons
create_icon 48 "android/app/src/main/res/mipmap-mdpi/ic_launcher_round.png"
create_icon 72 "android/app/src/main/res/mipmap-hdpi/ic_launcher_round.png"
create_icon 96 "android/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png"
create_icon 144 "android/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png"
create_icon 192 "android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png"

echo "✅ Icons created successfully!"
echo "App will now show 'JK' on royal blue background"
