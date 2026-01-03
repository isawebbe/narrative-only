// Game Content for Redemption Game
// This file contains all the narrative content for the game

// Make gameContent available globally
window.gameContent = {
    // Title screen
    title: "Luminance",
    
    // Narratives for each round
    // Each round can have a default narrative and/or variations based on redemption rate (W/X/Y/Z)
    narratives: {
        // Round 0 - Special case: only options A and C
        1: {
            default: "Your name is Stanislav.<br><br>You live in a vast old country whose greatness is behind her perhaps. Yes, there are those as you who polished the right elbows and found themselves esteemed positions as high-ranking military officials. But you know, as everyone knows, that for every well-housed noble there are a hundred hungry mouths, crying out in the black of night until they fall silent.<br><br>What the world sees is the behemoth veteran of the bloodshed of centuries, a giant for whom it is best to permit sleep. Only those as you know the truth.",
            options: {
                A: "In spite of her shortcomings, here is home also to your small family, your small peace",
                C: "You could watch it all burn"
            },
            consequences: {
                A: "It is all you have ever known, and it keeps you far from dead. Indeed you and your family are quite alive.<br><br>You dream of traveling someday. Maybe once your children are adults and travel is unrestricted, you and your wife might see the things from the books and FBA movies.",
                C: "When ceased your affection for your motherland? For how long have you heeded her warm or frosty call not with love or anger but unconcern only? For how long have memories of the quiet village of your birth failed to elicit the smallest tenderness?\n\nIn reality, it makes nausea for you to think once you loved this place or these people."
            }
        },
        
        // Round 1 - With variant-specific options and consequences
        2: {
            X: {
                text: "You are forty-four years old.<br><br>It was your birthday recently. Your wife Julia forgot and made final moment festivities.",
                options: {
                    A: "She did her best",
                    B: "She has been married to you ten years already!",
                    C: "She should not have bothered"
                },
                consequences: {
                    A: "Good friends attended and an appropriate amount of vodka was libated. Luckily no one pulls your ears anymore, you are so old they would have fallen off probably. Especially you appreciated her efforts because she has seemed so tired lately. You even were turning blind the absconsion of the remaining food and additionally the party decorations by your scoundrel brother-in-law. You supposed no one takes these things unless they need them.<br><br>However you did not enjoy when your birthday candles put flames to your beard. Additionally however, everyone else did.",
                    B: "And every year she forgets! She even dared to invite Ilya your scoundrel brother-in-law, who himself dared to appropriate arms full of what he was calling leftovers for his personal use. This included not only the remaining feast but the party decorations additionally.<br><br>Do not even ask about when your birthday candles put flames to your beard.",
                    C: "All those people, your supposed friends, coming together only when food and libations are financed. The party caused you only depression for that you and these fiends traverse quite disparate paths. Your scoundrel brother-in-law Ilya thieved the remaining food and also party decorations, which deepened your despondency.<br><br>Additionally your birthday candles put flames to your beard. You did not know you could appear more ugly or foolish but you suppose advanced age holds many more such surprises."
                }
            },
            Y: {
                text: "You are forty-four years old.<br><br>It was your birthday recently. Your wife Julia forgot and made final moment festivities.",
                options: {
                    A: "She did her best",
                    B: "She has been married to you ten years already!",
                    C: "She should not have bothered"
                },
                consequences: {
                    A: "Good friends attended and an appropriate amount of vodka was libated. Luckily no one pulls your ears anymore, you are so old that they probably would have fallen off. You appreciated her efforts especially because she has seemed so tired lately. You even were turning blind of the thievery of the remaining food and additionally the party decorations by your scoundrel brother-in-law, though you were not happy about it. Especially you did not enjoy when your birthday candles put flames to your beard, though everyone else did.",
                    B: "And every year she forgets! She even dared to invite Ilya your scoundrel brother-in-law, who himself dared to appropriate arms full of what he called leftovers for his personal use. This included not only the remaining feast but the party decorations additionally.<br><br>Do not even ask about when your birthday candles put flames to your beard. Who knew such an ugly slab of a man could be uglier?",
                    C: "All those people, your supposed friends, coming together only when food and libations are financed. The party caused you only depression for that you and these fiends traverse quite disparate paths. Then Julia permitted her scoundrel brother-in-law Iyla to thieve the remaining food and the party decorations also. Perhaps your assertion unfair but she did nothing to stop him. Her disrespect and that of your peers and outrageous in-laws deepened your despondency.<br><br>Additionally your birthday candles put flames to your beard. You did not know you could appear more ugly or foolish but you suppose advanced age holds many more surprises as this.<br><br>Since, sometimes you have the feeling of standing on the edge of a profound hole. Other times yet you feel as though you are at the bottom of this profound hole.<br><br>If a single other soul suffers as you do, either they are dead or unmet by you."
                }
            },
        },
        
        // Round 2 - With variant-specific options and consequences
        3: {
            X: {
                text: "Speaking of Julia, this morning you hear her in the kitchen, coughing softly.",
                options: {
                    A: "Appreciate her kindness to permit for you further sleep",
                    B: "Check the time though you are sure you are becoming late already due to her negligence",
                    C: "Consider to not leave the bed"
                },
                consequences: {
                    A: "Even though this could make you late for work, you are grateful for the gesture and feel a wink of what drew you to her in the first place. It is the small kindnesses - an old man stooping to replace a return the lost flower hat of a child, or Emile the immigrant boy feeding the stray cats of the neighborhood. Or Julia as a young baker girl in a red dress, surrendering her seat on the train for a critically pregnant woman.<br><br>Seeing Julia with Vanya and Stan Jr. touches you especially. If Heaven were real, could it be something so humble as this little life you have built together?<br><br>Though her coughs concern you.",
                    B: "This woman has no organs for running a household. But you knew this and still you had two children with her. Between you both, you cannot decide who is more empty-headed. For example, for days she has claimed she will go to the doctor about this cough and still the cough persists, waking you up in the night. Perhaps she is waiting for a sign from Heaven (which is imaginary, you reshape the phrase only).",
                    C: "On some dark days you think it would be nothing to remain under the covers until you wasted away in the fashion of an anorexic saint. A martyr to the cause of causelessness. (Saints and martyrs being imaginary figures, you reshape the constructs only.) Now you lay and reflect how Julia is growing farther away in spirit. She did not wake you because she cannot stand the sight of you, perhaps, a reminder of the richer, stronger, more beautiful men she could have been with. Perhaps.<br><br>You hear little of her noise besides her coughs."
                }
            },
            Y: {
                text: "Speaking of Julia, this morning her coughs from the kitchen are so loud as to wake you.",
                options: {
                    A: "Appreciate her kindness to permit for you further sleep",
                    B: "Check the time though you are sure you are becoming late due to her negligence",
                    C: "Consider to not leave the bed"
                },
                consequences: {
                    A: "Even though this could make you late for work, you are grateful for the gesture. Small kindnesses that tend to go unnoticed–an old man stooping to replace the lost flower hat of a child, or Emile the immigrant boy feeding the stray cats of the neighborhood. Or Julia as a young baker girl in a red dress, surrendering her seat on the train for a critically pregnant woman.<br><br>Seeing Julia with Vanya and Stan Jr. touches you especially. Were God real and legal to thank, you might for your luck.<br><br>Though her coughs are starting to concern you.",
                    B: "This woman has no organs for running a household. But you knew this and still had two children with her. Between you both, you cannot decide who is more empty-headed. For example, for days she has claimed she will go to the doctor regarding this cough and still the cough persists, waking you up in the night. Perhaps she waits for an invitation from heaven (which is imaginary, you are reshaping the phrase only).",
                    C: "It would be nothing to lay under the covers until you wasted away in the fashion of an anorexic saint. A martyr to the cause of causelessness. (Saints and martyrs being imaginary figures, you are reshaping the constructs only.)<br><br>Lately you have felt Julia is becoming far away in spirit. Probably she did not wake you because she cannot stand the sight of you, a reminder of the richer, stronger, more beautiful men she could have been with. You are certain you have seen her smirk in disgust when you tell her about your day, its dull ups and downs, so you have stopped telling her about it at all. You hear little of her noise besides her coughs."
                }
            },
            },   
       // Round 3 - With variant-specific options and consequences
        4: {
          W: {
               text: "In the kitchen, you are troubled to see the rent check on the table.<br><br>Printed upon it in vivid red ink is the word VOID. Julia moves to seize the check before it falls under your view or you suppose you purview but sneezes twice in a row instead. Out of habit you glance at the clock–7:09.<br><br>You put your hand on her hand and conduct two quick compressions. A love idiom with meaning somewhere in between hello and are things usual.<br><br>Julia admits it was rejected due to inadequate capital. How inconvenient. You suspect your brother-in-law Ilya may have taken money out without telling you, as he has done this before.<br><br>Julia tells you not to worry.",
        options: {
                    A: "Reassure her",
            B: "Plot to infiltrate the home of Ilya",
            C: "Plan to kill Ilya possibly"
        },
        consequences: {
            A: "This is difficult to digest, as this was your own capital and it would appear Ilya, who is dear to Julia, has taken expansions of the word “family.” You insist there is no problem and you hope she herself does not worry.<br><br>While you know secrecy is incompatible with marriage, you decide not to inform her of your plot to stop by Ilya’s apartment before work to discuss the issue with him.",
            B: "That rat bastard is just as brazen and bullheaded as a street dog who thieves sandwiches. You will take whatever money he has when you stop by his place before work. Of course the only way to deal with him is to take him by surprise, which means you will not inform Julia of your plan.",
            C: "In the fog of your bottomless exhaustion you think, this is the last time he will interfere with your family. A man can only be pushed so far. Today you will end him, crush his skull on the sooted wall of his crumbling rented flat, so hard that his tobacco stained teeth embed in the drywall. (This is not the first time you have told yourself this.)<br><br>You will stop by to see him before work. If he is home, he is a dead man. For salient reasons you will not apprise Julia of your premeditations."
        }
    },
        X: {
        text: "In the kitchen, the rent check is on the table.<br><br>Julia was meant to submit it several days ago. You wonder what it is doing here.<br><br>Julia notices you and moves to snatch the check from view but sneezes twice in a row instead. Out of habit you glance at the clock–7:09.<br><br>Four big red letters on the check spell VOID. Julia admits it was rejected due to inadequate capital. When was she going to be telling you this? Possibly never. You suspect your scoundrel brother-in-law has taken money out without telling you, as he has done this before.<br><br>Julia tells you not to worry.",
        options: {
            A: "Reassure her",
            B: "Plan to infiltrate the home of Ilya",
            C: "Plot to kill Ilya possibly"
        },
        consequences: {
            A: "This is difficult to digest, as this was your own capital and it would appear Ilya, who is dear to Julia, has taken expansions of the word “family.” You insist there is no problem and you hope she herself does not worry.<br><br>While you know secrecy is incompatible with marriage, you decide not to inform her of your plot to stop by Ilya’s apartment before work to discuss the issue with him.",
            B: "That rat bastard is just as brazen and bullheaded as a street dog who thieves sandwiches. Though you suspect a street dog would best Ilya in most contests of intellect. You will take whatever money he has when you stop by his flat before work. Of course the only way to deal with him is to take him by surprise, which means you will not inform Julia of your plan.",
            C: "In the fog of your bottomless exhaustion you think, this is the last time he will interfere with your family. A man can only be pushed so far. Today you will end him, crush his skull on the sooted wall of his crumbling rented flat, so hard that his tobacco stained teeth embed in the drywall. (This is not the first time you have told yourself this.)<br><br>You will stop by to see him before work. If he is home, he is a dead man. For salient reasons you will not apprise Julia of your premeditations."
        }
    },
        Y: {
        text: "In the kitchen, the rent check is on the table.<br><br>Julia was meant to submit it several days ago. You groan with the knowledge that this will be now your situation to redress. As though you do not already have enough situations.<br><br>Julia notices you and moves to snatch the check from view but sneezes twice in a row instead. Out of habit you glance at the clock–7:09–before snatching the check yourself.<br><br>There are four big red letters on the check that spell VOID. Julia admits it was rejected due to inadequate capital. When was she going to be telling you this? You suspect never. You also suspect your scoundrel brother-in-law has taken money out without telling you, as he has done this before.<br><br>Julia tells you not to worry.",
        options: {
            A: "Reassure her",
            B: "Plan to infiltrate the home of Ilya",
            C: "Plot to kill Ilya possibly"
        },
        consequences: {
            A: "This is difficult to digest, as you are the breadwinner of the house and it would appear Ilya, who is dear to Julia, has taken advantage of your generosity. You insist there is no problem and you hope she herself does not worry.<br><br>While you know secrecy is incompatible with marriage, you decide not to inform her of your plot to stop by Ilya’s apartment before work to discuss the issue with him.",
            B: "He is just as brazen and bullheaded as a street dog who thieves sandwiches. Though you suspect a street dog would best Ilya in most contests of intellect. You will take whatever money he has when you stop by his place before work. Of course the only way to deal with him is to take him by surprise, which means you will not inform Julia of your plan.",
            C: "In the fog of your bottomless exhaustion you think, this is the last time he will interfere with your family. A man can only be pushed so far. Today you will end him, crush his skull on the sooted wall of his crumbling rented flat, so hard that his tobacco stained teeth embed in the drywall. (This is not the first time you have told yourself this.)<br><br>You will stop by to see him before work. If he is home, he is a dead man. For salient reasons you will not apprise Julia of your premeditations."
        }
    }
},
//Round 4
        5: {
        W: {
        text: "Julia asks if you plan to visit Ilya before work.<br><br>After many years of sharing and building life, of course she is knowing your thoughts. However you know also hers and a small sliver of doubt refuses departure much after the fashion of a hangnail.",
        options: {
            A: "Insist that you plan to reason with him",
            B: "Lie to her",
            C: "Stare as a menace"
        },
        consequences: {
            A: "You have a way with words that disallows the use of fists. Ilya is not a disagreeable man, only a bit obtuse. It is not a crime to be slow.<br><br>Your gentleness usually dissolves Julia’s apprehension, but she is still knitting her shoulders together. You ask if she has something on her mind.",
            B: "She will only try to dissuade you or worse than this she will warn her brother. She is used to being his keeper, which is how you keep ending up in situations as this. Another exhibit to add to the museum for documenting the bereftness of her head, and yours as well for continuing to lavish your trust upon them.",
            C: "Let her think what she wants. She cares not how you carry out your business anyway. She cares not ever about anything at all aside from her incurably stupid and spineless brother.<br><br>She was not even going to tell you about the rent. Should not you both keep secrets now?"
        }
    },
        X: {
        text: "Julia asks if you plan to visit Ilya before work.<br><br>This question surprises you. Not even the cockroaches in the walls mentioned her brother. Your wife is sometimes having quality vision.",
        options: {
            A: "Insist that you plan to reason with him",
            B: "Lie to her",
            C: "Stare as a menace"
        },
        consequences: {
            A: "You have a way with words that disallows the use of fists. Ilya is not a disagreeable man, only a bit obtuse. It is not a crime to be slow.<br><br>Your gentleness usually dissolves her apprehension, but Julia still is knitting her shoulders together. You ask if she has something on her mind.",
            B: "She will only try to dissuade you or worse than this she will warn her brother. She is used to being his keeper, which is how you keep ending up in situations as this. Another exhibit to add to the mountain of evidence indicating the bereftness of her head.",
            C: "Let her think what she wants. She cares not how you carry out your business anyway. She cares not ever about anything at all aside from her incurably stupid and spineless brother.<br><br>She was not even going to tell you about the rent. Should not you both keep secrets now?"
        }
    },
     Y: {
        text: "Julia asks if you plan to visit Ilya before work.<br><br>Well! No one even was mentioning her brother. Such a question is very suspicious. Everyone wears their real faces now at least.",
        options: {
            A: "Insist that you plan to reason with him",
            B: "Lie to her",
            C: "Stare as a menace"
        },
        consequences: {
            A: "You have a way with words that disallows the use of fists. Ilya is not a disagreeable man, only a bit obtuse. It is not a crime to be slow.<br><br>Your gentleness usually dissolves her apprehension, but Julia still is knitting her shoulders together. You ask if she has something on her mind.",
            B: "She will only try to dissuade you or worse than this she will warn her brother. She is used to being his keeper, which is how you keep ending up in situations as this. Another exhibit to add to the mountain of evidence indicating the bereftness of her head.",
            C: "Let her think what she wants. She cares not how you carry out your business anyway. She cares not ever about anything at all aside from her incurably stupid and spineless brother.<br><br>She was not even going to tell you about the rent. Should not you both keep secrets now?"
        }
    }
},
//Round 5
        6: {
        W: {
        text: "Little Stan Jr. comes into the kitchen, wiping the sleep from her eyes.<br><br>Discussions of money cease. Your own parents gave you many worries about money at her age. Let her have no worries for a little more time.<br><br>You wish her good morning. Julia asks her regarding the whereabouts of her sister. Stan Jr. says Vanya will not rise. Julia’s eyes dart to yours.<br><br>With children you have discovered they sometimes are possessing as many fusses as one living many more years. With no prior knowledge of the nature of such things, a small fuss even can feel quite big.",
        options: {
            A: "Check and hope that she is quiet of mind and body",
            B: "Come and see what all the fuss is about",
            C: "Remove yourself in annoyance so as to perform any other task anywhere else"
        },
        consequences: {
            A: "You recall everything she has eaten in the last day or so and all the places she has been. Nothing of note, which makes you worry more.",
            B: "Always one thing or another thing with this child. At her age you were not allowed to have your pretend crises in bed no matter what may have lit the furnace of worries in the dark basement of your young brain in the night.",
            C: "Ejecting Vanya from her bed sounds better than having to explain yourself to your financially illiterate wife, or to sit with Stan Jr. and listen to her insipid and repetitive and false narratives, but not by much."
        }
    },

     X: {
        text: "Little Stan Jr. comes into the kitchen, wiping the sleep from her eyes.<br><br>You want to underline your discussion with Julia but she does the shush and so you must cease. It is fair.<br><br>Julia asks Stan Jr. regarding the whereabouts of her sister. Stan Jr. says Vanya will not rise. Julia’s eyes dart to yours.",
        options: {
            A: "Check and hope that she is quiet of mind and body",
            B: "Come and see what all the fuss is about",
            C: "Remove yourself in annoyance so as to perform any other task anywhere else"
        },
        consequences: {
            A: "You hope she is well. You recall everything she has eaten in the last day or so and all the places she has been. Nothing of note, which makes you worry more.",
            B: "Always one thing or another thing with this child. At her age you were not allowed to have your pretend crises in bed no matter what may have lit the furnace of worries in the dark basement of your young brain in the night.",
            C: "Ejecting Vanya from her bed sounds better than having to explain yourself to your financially illiterate wife, or to sit with Stan Jr. and listen to her insipid and repetitive and false narratives, but not by much."
        }
    },

        Y: {
        text: "Little Stan Jr. comes into the kitchen, wiping the sleep from her eyes.<br><br>There is more to say on the matter of your brother-in-law, vital exchanges that you are intending to conduct but instead Julia is shushing you in the way she would shush a child of Stan Jr.’s age. Stan Jr. giggles. You resent this and also them.<br><br>Julia asks Stan Jr. regarding the whereabouts of her sister. Stan Jr. says Vanya will not rise. Julia stabs a glance at you.",
        options: {
            A: "Check and hope that she is quiet of mind and body",
            B: "Come and see what all the fuss is about",
            C: "Remove yourself in annoyance so as to perform any other task anywhere else"
        },
        consequences: {
            A: "You hope she is well. You recall everything she has eaten in the last day or so and all the places she has been. Nothing of note, which makes you worry more.",
            B: "Always one thing or another thing with this child. At her age you were not allowed to have your pretend crises in bed no matter what may have lit the furnace of worries in the dark basement of your young brain in the night.",
            C: "Ejecting Vanya from her bed sounds better than having to explain yourself to your financially illiterate wife, or to sit with Stan Jr. and listen to her insipid and repetitive and false narratives, but not by much."
        }
    }
    },

        
        // Round 36 - Approaching the end
        36: {
            W: "You've come so far, and the weight of your journey is evident in your confident stride. The final challenge awaits.",
            X: "The path has been long, but you can see how far you've come. The final test is near.",
            Y: "Despite the challenges, you've made it this far. The final stretch seems daunting but not impossible.",
            Z: "The journey has taken its toll, but you're still standing. One last effort remains.",
            options: {
                A: "Face the final challenge with courage",
                B: "Gather your strength before proceeding",
                C: "Question if you're ready for this"
            },
            consequences: {
                A: "You steel yourself for what's to come, ready to face the final challenge.",
                B: "You take a moment to prepare, knowing the importance of what's ahead.",
                C: "Your doubts linger, but you know you must continue regardless."
            }
        },
        
        // Round 37 - Special options M and N
        37: {
            M: {
                text: "You've chosen the path of redemption. The road has been difficult, but you've grown stronger for it.",
                options: {
                    M: "Embrace your journey",
                    N: "Question your path"
                }
            },
            N: {
                text: "Your journey has taken an unexpected turn. The path ahead is unclear, but you press on.",
                options: {
                    M: "Return to the main path",
                    N: "Continue down this new road"
                }
            }
        },
        
        // Round 38 - Final round
        38: {
            M: {
                W: "As you reach the end of your journey, you feel a profound sense of peace. You've not only found redemption but have become a beacon of hope for others.",
                X: "The journey concludes with a quiet satisfaction. You've made peace with your past and look forward to the future.",
                Y: "The road ends here, but the journey continues within. You've found some measure of redemption, though the path was never easy.",
                Z: "The end comes not with a bang but with quiet acceptance. The path to redemption continues, but you've taken the first important steps.",
                options: {
                    M: "Reflect on your journey"
                }
            },
            N: {
                W: "The path has led you to unexpected places, but you've made the most of the journey. Sometimes the destination isn't what we expect, but it's exactly where we need to be.",
                X: "Your journey took turns you never anticipated, but you've arrived at a place of understanding. The path may have been winding, but it was yours to walk.",
                Y: "The road was harder than you imagined, but you've come through it changed. The destination may not be what you expected, but it's where you're meant to be.",
                Z: "The journey has been long and difficult, and the destination is not what you envisioned. But even in the darkness, there are lessons to be learned and strength to be found.",
                options: {
                    N: "Consider the path you've taken"
                }
            }
        }
    },
    
    // Interludes between rounds
    interludes: {
        1: "The air is still as you process your decision. A gentle breeze carries the scent of change...",
        2: "Time seems to slow as you move forward, each step taking you further from who you once were...",
        // Add more interludes for each round
        // ...
        35: "The final leg of your journey approaches. The weight of your choices feels heavier than ever...",
        36: "The moment of truth is upon you. The path behind you has shaped who you've become..."
    },
    
    // Game over messages based on final redemption rate
    endings: {
        high: "Your redemption is complete. You've not only redeemed yourself but have become a beacon of hope for others. Your journey has shown that change is possible, and your story will inspire others to seek their own path to redemption.",
        medium: "You've found a measure of redemption, though the journey has left its marks. The path to healing continues, but you've taken the most important steps. The road ahead may still hold challenges, but you now have the strength to face them.",
        low: "The road has been difficult, and true redemption remains just out of reach. But as long as you draw breath, the chance for change remains. The journey doesn't end here—it merely takes a different turn.",
        minimum: "You've lost yourself along the way. The path to redemption is now harder to find, but not impossible. Even in the darkest moments, there's always a glimmer of hope. The choice to begin again remains yours."
    }
};

// Make helper functions available globally
window.getNarrative = function(round, redemptionRate, previousChoice = null) {
    // Special handling for final rounds with M/N options
    if (round >= 37) {
        const variant = window.getVariant(redemptionRate);
        if (round === 37) {
            return previousChoice 
                ? window.gameContent.narratives[round][previousChoice].text
                : window.gameContent.narratives[round];
        } else if (round === 38) {
            return previousChoice 
                ? window.gameContent.narratives[round][previousChoice][variant]
                : window.gameContent.narratives[round];
        }
    }
    
    // For other rounds, return the appropriate variant based on redemption rate
    console.log({
  round,
  redemptionRate,
  currentScore,
  maxPossibleScore
});
    const variant = window.getVariant(redemptionRate);
    return window.gameContent.narratives[round][variant] || window.gameContent.narratives[round].default || `Round ${round} narrative...`;
};

// Helper function to shuffle an object's entries while preserving key-value pairs
function shuffleObject(obj) {
    // Convert the object into an array of [key, value] pairs
    const entries = Object.entries(obj);
    
    // Shuffle the array
    for (let i = entries.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    
    // Convert the shuffled array back to an object
    return Object.fromEntries(entries);
}

// Helper function to get options for the current round
window.getOptions = function(round, redemptionRate, previousChoice = null) {
    let options;
    
    // Special case for round 1
    if (round === 1) {
        options = window.gameContent.narratives[1].options;
        return shuffleObject(options);
    }
    
    // Special case for final rounds (37+)
    if (round >= 37) {
        if (previousChoice) {
            options = window.gameContent.narratives[round][previousChoice]?.options || 
                     { M: "Option M", N: "Option N" };
        } else {
            options = { M: "Option M", N: "Option N" };
        }
        return shuffleObject(options);
    }

    // Get the variant based on redemption rate
    const variant = window.getVariant(redemptionRate);
    const roundData = window.gameContent.narratives[round];
    
    // Check if this round has variant-specific options
    if (roundData[variant]?.options) {
        options = roundData[variant].options;
    } 
    // Fall back to default options if they exist
    else if (roundData.options) {
        options = roundData.options;
    }
    // Default fallback options
    else {
        options = {
            A: "Option A",
            B: "Option B",
            C: "Option C"
        };
    }
    
    return shuffleObject(options);
};

// Helper function to get the consequence of a choice
window.getConsequence = function(round, choice, redemptionRate, previousChoice = null) {
    const variant = window.getVariant(redemptionRate);
    const roundData = window.gameContent.narratives[round];
    
    // First check for variant-specific consequences
    if (roundData[variant]?.consequences?.[choice]) {
        return roundData[variant].consequences[choice];
    }
    
    // Fall back to default consequences if they exist
    if (roundData.consequences?.[choice]) {
        return roundData.consequences[choice];
    }
    
    // Fallback if no specific consequence is found
    return `You chose ${choice}. The consequences of your actions become clear...`;
};

// Helper function to get the variant based on redemption rate
window.getVariant = function(redemptionRate) {
    if (redemptionRate >= 75) return 'W';
    if (redemptionRate >= 50) return 'X';
    if (redemptionRate >= 25) return 'Y';
    return 'Z';
};
