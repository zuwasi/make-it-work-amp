import type { PluginAPI } from '@ampcode/plugin'

export default function (amp: PluginAPI) {
  amp.registerCommand(
    'go-deep',
    {
      title: 'Go Deep',
      category: 'Make It Work',
      description:
        'Build a 3-tier documentation system (AGENTS.md, orientation maps, domain & UC skills) for this codebase',
    },
    async (ctx) => {
      if (!ctx.thread) {
        await ctx.ui.notify('Open a thread first, then run this command.')
        return
      }
      await ctx.thread.append([
        {
          type: 'user-message',
          content:
            'Load the skill "go-deep" and run the full workflow to build a 3-tier documentation system for this codebase.',
        },
      ])
    },
  )

  amp.registerCommand(
    'close-the-gaps',
    {
      title: 'Close the Gaps',
      category: 'Make It Work',
      description:
        'Product Analyst session: analyze a ticket, detect requirement gaps, refine into Gherkin-format spec',
    },
    async (ctx) => {
      if (!ctx.thread) {
        await ctx.ui.notify('Open a thread first, then run this command.')
        return
      }
      const ticketInput = await ctx.ui.input({
        title: 'Ticket ID or content',
        helpText:
          'Enter a ticket ID (e.g. PROJ-123) or paste the ticket content. Leave empty to paste in chat.',
        submitButtonText: 'Start Analysis',
      })
      const prompt = ticketInput
        ? `Load the skill "close-the-gaps" and run the ticket refinement workflow for: ${ticketInput}`
        : 'Load the skill "close-the-gaps" and run the ticket refinement workflow. I will paste the ticket content next.'
      await ctx.thread.append([{ type: 'user-message', content: prompt }])
    },
  )
}
