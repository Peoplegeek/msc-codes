export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { label, data } = body;

  if (!label) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Label is required'
    });
  }

  const result = await pupilClient.sendAnnotation(label, data || {});

  return {
    success: true,
    pupil_available: pupilClient.isAvailable(),
    pupil_sent: !!result
  };
});

