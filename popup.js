const templates = {
  professional: {
    email: (text) => `Subject: ${text.split(' ').slice(0, 5).join(' ')}\n\nDear [Name],\n\nI hope this email finds you well. I wanted to reach out regarding ${text}.\n\nI would appreciate the opportunity to discuss this further at your earliest convenience.\n\nBest regards,\n[Your Name]`,
    tweet: (text) => `Professional take on ${text}:\n\nIn today's competitive landscape, ${text} isn't just an option—it's a necessity. Here's why:\n\n→ ${text}\n\n#Business #Professional`
  },
  casual: {
    email: (text) => `Hey!\n\nJust wanted to say ${text}. Let me know when you're free to chat!\n\nCheers`,
    tweet: (text) => `Unpopular opinion: ${text}\n\nSometimes the best ideas come from ${text}. What's your take? 💭`
  },
  persuasive: {
    email: (text) => `Subject: Transform Your ${text.split(' ')[0]} Starting Today\n\nHi [Name],\n\nImagine if ${text}. That's exactly what we help businesses achieve.\n\nOur clients have seen 3x results in just 30 days. Would you be open to a brief call this week?\n\nBest,\n[Your Name]`,
    tweet: (text) => `Hot take: ${text}\n\n94% of people who try this agree.\n\nHere's the truth about ${text}:\n\n[Your insight here]\n\nSave this. You'll thank me later.`
  },
  creative: {
    email: (text) => `Subject: A Story About ${text.split(' ').slice(0, 3).join(' ')}\n\nDear Reader,\n\nOnce upon a time, someone told me ${text}.\n\nThis changed everything.\n\n[Your Name]`,
    tweet: (text) => `Story time: ${text}\n\nI never expected this to change my perspective, but it did.\n\nHere's what I learned:\n\n[Your lesson]\n\n👇 Your turn`
  },
  technical: {
    email: (text) => `Subject: Technical Documentation: ${text}\n\nHi Team,\n\nRegarding ${text}, I've outlined the key technical considerations below.\n\n## Overview\n${text}\n\n## Implementation\nPlease review the attached documentation.\n\nRegards,\n[Your Name]`,
    tweet: (text) => `Technical breakdown: ${text}\n\nThe ${text} approach works because:\n\n1. [Reason 1]\n2. [Reason 2]\n3. [Reason 3]\n\n#DevCommunity #TechTips`
  }
}

function generateText() {
  const mode = document.getElementById('mode').value
  const input = document.getElementById('input').value
  const output = document.getElementById('output')
  const resultText = document.getElementById('resultText')
  const button = document.getElementById('generate')
  
  if (!input.trim()) {
    alert('Please enter some text first!')
    return
  }
  
  button.textContent = '⏳ Generating...'
  button.disabled = true
  
  setTimeout(() => {
    const email = templates[mode].email(input)
    const tweet = templates[mode].tweet(input)
    resultText.textContent = email + '\n\n---\n\n📱 Tweet version:\n' + tweet
    output.style.display = 'block'
    button.textContent = '✨ Generate with AI'
    button.disabled = false
  }, 800)
}
