#!/bin/bash
# son.sh W CIKTI : parçaları birleştirir, sesi -14 LUFS'a getirir
m=$(ffmpeg -hide_banner -i $1/mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=9:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
v(){ echo "$m" | grep "\"$1\"" | grep -oE '\-?[0-9]+\.[0-9]+'; }
ffmpeg -v error -y -f concat -safe 0 -i $1/l.txt -i $1/mix.wav -c:v copy -af "loudnorm=I=-14:TP=-1.2:LRA=9:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset)" -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart $2
