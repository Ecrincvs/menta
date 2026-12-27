# sahne kayıtlarından kontrol şeridi: serit.sh cikti.png sahne…
o=$1; shift; i=0; T=$(mktemp -d)
for s in "$@"; do n=$(ls tanitim/cikti/reels/$s/*.jpg | wc -l); for k in 5 30 55 80 97; do f=$(printf %05d $((n*k/100))); ffmpeg -y -v error -i tanitim/cikti/reels/$s/$f.jpg -vf scale=234:420 $T/$(printf %03d $i).png; i=$((i+1)); done; done
ffmpeg -y -v error -i $T/%03d.png -vf "tile=10x$(((i+9)/10))" -frames:v 1 "$o"
