#!/usr/bin/env bash
# Simuliert ein IKR-RISC-II-Programm (braucht Node.js).
#
# Nutzung:  ./sim.sh <datei.s> [--ideal] [--kurz]
# Beispiel: ./sim.sh am_rechner/beispiele/betragssumme.s --ideal
#
#   --ideal  perfekte Sprungvorhersage (sonst: Canceling Branches, 2 bzw. 1 Straftakt)
#   --kurz   nur Ergebnis, kein Befehls-Trace
if [ $# -lt 1 ]; then sed -n '2,8p' "$0"; exit 1; fi
node "$(dirname "$0")/am_rechner/sim.js" "$@"
