const MIN_LOADING_TIME = 2000

async function finishLoading() {
  const { dataset } = document.documentElement
  if (!("loading" in dataset)) return
  await Promise.all([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, MIN_LOADING_TIME)),
  ])
  delete dataset.loading
}

/** Resolves once the loading screen is gone. */
export const pageReady = finishLoading()
