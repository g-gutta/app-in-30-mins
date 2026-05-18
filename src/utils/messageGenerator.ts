const templates = [
  "Happy Birthday {name}! At {age}, you're officially too old to be good at {hobby}. Time to take up knitting!",
  "Wow, {name}, you're {age}! That's like, really old. But hey, at least you still have {hobby} to distract you from your impending wrinkles!",
  "Happy {age}th Birthday {name}! May your day be as awesome as you think you are at {hobby}.",
  "{name}, I was going to make an age joke, but at {age}, it's just sad. Anyway, keep being mediocre at {hobby}!",
  "Cheers to {name}! You're {age} now, which means a night of wild {hobby} is going to require a week of recovery. Happy Birthday!",
  "Happy Birthday {name}! Remember when we thought {age} was old? Well, it is. Go enjoy some {hobby} while your joints still let you!"
];

export function generateMessage(name: string, age: string, hobby: string): string {
  if (!name || !age || !hobby) return "";
  const randomIndex = Math.floor(Math.random() * templates.length);
  const template = templates[randomIndex];
  
  return template
    .replace(/{name}/g, name)
    .replace(/{age}/g, age)
    .replace(/{hobby}/g, hobby);
}
