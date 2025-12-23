export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { label, data } = body;

  if (!label) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Label is required'
    });
  }

  // Send to Pupil
  // We don't block the response on the Pupil reply to keep it fast, 
  // but we should await it to ensure it's sent.
  // For high frequency, maybe fire and forget? 
  // But standard usage is await to prevent socket race conditions (REQ/REP).
  const result = await pupilClient.sendAnnotation(label, data || {});

  return {
    success: !!result,
    pupil_reply: result
  };
});

