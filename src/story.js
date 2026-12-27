// A log entry is written at every well. These are also the names used by
// the atlas and by the currently active crossing.
export const acts=['The Walking City','The Borrowed River','A Thousand Footprints','The Salt Fire']
export const log=[
 ['Sunspoke Pass','Nima','I used to count the doors in our city. Seven hundred and three. Now I count the legs underneath it. Still six, thank the skies.','The Clockwork Helm can take over aiming. You can always turn the ring yourself.'],
 ['The Dry Aqueduct','Oren','The water wheel is turning in an empty riverbed. Wind from the east. Same direction as those little red backs.','A Sap Mortar slows a whole pack. Mix sap with flame to make it burst.'],
 ['Bellglass Well','Nima','Someone hung a hundred brass bells over the well. Every time a red shell passes underneath, one rings. Listen.','Salt gusts are coming. Face the red chevrons at impact or open Pip’s wings.'],
 ['Cairn Market','Oren','Found the stone merchants’ wagon. Two wheels, fourteen umbrellas, no merchants. Pip insists on taking the umbrellas.','When a spitter’s red ring is nearly full, aim at it to parry. A fresh vent also works.'],
 ['The Stone Choir','Nima','I thought that was thunder. Look under the bridge. That’s a claw.','Break the joints to drop the giant’s guard. The gold sight gives a damage bonus.'],
 ['The Gatekeeper','Oren','Pip left his old shell in the pass. By dawn, the well keepers had a gate, two towers and a roof. They named the town First Light.','Choose a body at the forge. You can change it for free at any well.'],
 ['Mintwater','Nima','Cool water! Pip soaked us right through. Oren stood in the fountain, laughing like I’ve never heard him laugh.','Watch for buried fins. Divers surface near the city. Pulse to catch them early.'],
 ['The Reed Roads','Oren','These reed knots aren’t traps. I used to tie the same ones to keep a cradle level on a ship.','Wasp nurseries cover all angles. Fit another hive at any socket for free.'],
 ['Marble Orchard','Nima','The orchard is carved from marble, but in the hollow of every stone fruit there’s a seed. I’ve filled my pockets.','The big round nests split into two hatchlings. Keep a pulse ready.'],
 ['Lantern Ferry','Nima','A ferryman says the red-backed folk call themselves the Rill. He wanted to know why our cannons were pointed at the ferry.','Some Rill carry lights. The gold and green rescue signal marks a friendly boat.'],
 ['Hollow Crown','Oren','Found a piece of glass as tall as my workshop. Whatever passed through here cut it clean in half.','The second giant calls in sailwings. Watch its joints when it drops to half strength.'],
 ['The Glass Regent','Nima','We leave a town called Silverwake behind us. Its tallest tower has a mirror. On clear days, they can flash a message to First Light.','Your second molt opens another socket. Try aiming a lance opposite a mortar.'],
 ['The Amethyst Cut','Nima','Look at their tracks. They’re moving the same way we are. Even the ones that fought us doubled back toward the sea.','Sailwings weave. Wasps and the Black Reef graft can reach them.'],
 ['Falling Stars','Oren','We found a map in a broken saddle. They’ve marked the wells with little drawings of the same brass bells we heard.','A branch crown needs both paths. Reset the forge at a well to try a different build.'],
 ['Cobalt Vault','Nima','Oren taught me the mirror code. I sent a question to the Rill. Where are you going? A red wing flashed back. Home.','Save the rescue line for a signal outside the gold arc.'],
 ['A Choir of Dust','Oren','The red on those shells is paint. Beneath it the edges are scorched white. Something out there burns hotter than my furnace.','Fast packs can circle behind the city. Anchor mines reward a steady spin.'],
 ['Cinder Stair','Nima','I can see a red line from horizon to horizon. The largest of the Rill has turned to meet it. The others shelter at her feet.','Four joints guard the final giant. Direct hits on an exposed joint matter most.'],
 ['Mother of Embers','Nima','Those are cradles. They’re running from the salt fire, too. I sent every bell we have ringing the signal for safe passage.','The Rill have joined the caravan. Save them from the burning husks behind them.'],
 ['Whitewater Kiln','Oren','Third outpost’s called Open Door. We hung a blue flag and a red one on the same rope. Good strong wind for both.','A ready vent can block a salt gust even when the guns are cold.'],
 ['Ash on the Wind','Nima','The Rill sent a gift. Seven hundred and three little wooden nameplates, and a blank one for the door we haven’t built yet.','Ward drums and the Repair Garden can keep Pip walking through a long siege.'],
 ['The Last Beacon','Oren','We’ve taken the railings off the east balcony. Riveted them end to end, they make half a bridge. The Rill are building the other half.','A steady aim collects a signal even while the cable is cooling.'],
 ['Saltbreak','Nima','The last beacon went dark. A moment later, a thousand little lanterns came on. They’re showing Pip the way.','Fast comets strike once and break. Turn toward them or pulse before impact.'],
 ['The Burning Narrows','Oren','There’s only one way over. Pip has to be the bridge. I’ve rigged every winch on his back. Captain, bring them home.','Lead six of nine caravans across. Use Rescue or hold the gold sight on each signal.'],
 ['Bridge of Wings','Nima','For the first time in seven years, Pip folded his legs beneath him and slept. At dawn we hung the last nameplate on the gate. It said Everyone.','A new caravan is gathering. Your city and every graft go with you.']
]
export const roads={
  1:['Spring road','Full repair and slower approach','The swarm loses one step in six.','drop'],
  2:['Wind wells','Repair 60 shell and gain 20 heat capacity','The cool air lasts one crossing.','wing'],
  3:['Brass canyon','Extra brass every second kill','Enemies have 12% more base health.','coin'],
  4:['Sunward rush','15% stronger guns and 50% more bounty','Enemies gain one pace per step.','sun']
}
export const aspects=[
  ['Unmolted','Reach the first great well.','pip'],
  ['Heavy Bastion','+60 shell, 20 barrier, 3 armor and 6° wider arcs. Turn 1° slower per tick.','shield'],
  ['Spin Engine','Turn 3° faster per tick. Vent 1.5 seconds sooner. Pair with the Pinion branch.','gear'],
  ['Living Swarm','Double garden growth, a free roaming wasp, stronger stings and faster hives.','leaf']
]
export const variants=['','Iron procession','Nursery trail','High winds','Siege spitters','Crowded road']
const prefixes=['Tamarind','Windward','Golden','Hushed','Jade','Glass','Saffron','Echo','Orchid','Thousand','Copper','Salt','Ember','Indigo','Willow','Morning','Sleeping']
const ends=['Bluffs','Reeds','Road','Crossing','Pass','Cairns','Beacon','Wells','Banks','Tide','Basin','Valley','Spire']
export function title(w){
  return log[w.leg-1]?.[0] || prefixes[w.track]+' '+ends[(w.leg+w.biome*3+w.track)%ends.length]
}
export function entry(w){
  return log[w.leg-1]||caravanEntry(w)
}
export const weapons=[
  null,
  ['Brass cannon','cannon','A quick shot that jumps between close targets.',0],
  ['Sap mortar','flask','Slow a cluster and prime it for a fire reaction.',40],
  ['Mirror lance','ray','Pierce a narrow line of enemies with sunlight.',50],
  ['Wasp hive','bee','Send a seeker after a threat in any direction.',72]
]
export const beasts=['','Skitter','Outrider','Plated ram','Spitter','Diver','Nest','Sailwing','Cinder','Giant','Joint','Hatchling','Comet']
export const bosses=['','The Gatekeeper','The Glass Regent','Mother of Embers']
export const lore=[
  ['Hold the line','Guns fire automatically inside their arcs. Tap a direction or use the turn controls. Keep the gold sight within 18° of a threat for 25% more damage while aiming manually.'],
  ['Stay cool','At full heat, guns jam for just under three seconds. Vent clears a jam and opens the wings for three seconds of heat-free fire. A pulse pushes back and stuns nearby threats.'],
  ['Read the sand','Red arrows warn of a salt gust. Hold the gold sight within 24° at impact, or open the wings, to earn 8 brass and 5 barrier. At a giant, attack the bright joints to collapse its guard.'],
  ['Parry a heavy blow','Spitters, cinders, comets and giants show a red ring. In the last second before impact, steer within 18° or vent in the last two-thirds of a second. A jade ring means you can reflect the strike and earn 4 brass.'],
  ['Bring them aboard','Press Rescue when a green SOS appears or aim the main sight there for two-thirds of a second. A heavy caravan needs your help even with Lantern Net on Standard and Peril.'],
  ['Grow the keep','Turn the gold sight toward loose brass to collect it before it sinks. The Brass Rake does it for you. Any mounted gun can be changed freely in the forge. The forge pauses time.'],
  ['Combine grafts','Coat the swarm with reactive sap, then set it alight for an explosion. Swing an anchor as the pinion charges, or let a wasp mark a giant for your cannons.'],
  ['Rest at wells','Finish a crossing for repairs and a choice of roads. The first three giants leave a shell outpost behind. Change bodies and rebuild all branches for a full refund at a well.'],
  ['Command at your pace','Hide the tab to suspend play. Foragers bring back brass for up to four hours. You can change pace, difficulty, contrast, subtitles and motion in Settings without losing progress.']
]

export const charters=[
  null,
  ['Still in the wind','Block 2 salt gusts','shield'],
  ['Open doors','Rescue 3 crews','skiff'],
  ['Dervish','Spin 20 quarter turns','gear'],
  ['Strike the bell','Chain 8 defeats','burst'],
  ['Catch and carry','Cast 2 rescue lines','rope']
]

export const watches=['Day','Dusk','Midnight','Eclipse']
export const lacquerNames=['Cobalt sky','River jade','Fire poppy','Moon ivory']

const messages=[
  ['Oren','The first time we stopped here, I couldn’t get the old pump to draw water. Today there were two boys swinging from its handle.'],
  ['Nima','Pip still stops for every pomegranate tree. Now he holds out a leaf for the small ones to stand on.'],
  ['Oren','The Rill taught us a new lashing for the signal mirrors. Three turns against the wind. It held until morning.'],
  ['Nima','One of the little red backs carried my telescope up the tower. I didn’t even ask.'],
  ['Nima','At first we had a blue flag and a red one. One ripped in a gale. Look up. See the patch?'],
  ['Oren','Beneath the ash we found a tiled floor. A house used to stand here. Another will.'],
  ['Nima','You can hear the bells of the old dry well from here. The Rill use them to teach the children to count.'],
  ['Oren','A gardener rode with us for just one well. I found a packet of seeds on the workbench.'],
  ['Nima','The youngest Rill call our city the Hat. Pip has earned the right to wear it at a jaunty angle.'],
  ['Oren','I showed a Rill smith how to make a cannon spring. She turned it into a music box.'],
  ['Nima','We waited for the wind to die. It didn’t, so we sailed a wagon instead.'],
  ['Oren','I stopped measuring how far we’ve marched. Now I count how many wells have a light in the window.'],
  ['Nima','Another picture from the school at First Light. Someone has drawn me even taller than Pip.']
]
export function caravanEntry(w){
  if(w.leg===9999)return [title(w),'Nima','Last page in the book, Captain. I saved it for a drawing of Pip. I still owe him a leg.','The logbook is full. Keep a copy of the journey in Saves.']
  let [who,words]=messages[(w.leg+w.seed)%messages.length]
  if(w.watch&&w.stars===3&&w.watches[w.watch-1]===1){
    who='Oren'
    words=['','Three lights, three bright mirrors. The glassmakers at First Light sent Pip a pot of river jade.',
      'Silverwake’s gift is the color of a poppy. A spot of fire to wear proudly this time.',
      'Open Door sent their finest white lacquer. On a moonless night we’ll be a little moon ourselves.'][w.watch]
  }else if(w.escort&&w.saved===w.flare){
    who='Nima';words='Nine lighted cars, no gaps in the line. Even the last one made the crossing.'
  }else if(w.watch&&w.stars<3){
    who='Nima';words='We lost the light for a moment, but we made the well. Our outposts will try again on the next watch.'
  }
  return [title(w),who,words,'The next fork changes the landscape and the swarm.']
}
