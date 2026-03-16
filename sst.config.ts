// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app(input: any) {
    return {
      name: 'jisho-wrapper',
      removal: input?.stage === 'production' ? 'retain' : 'remove',
      home: 'aws',
    };
  },
  async run() {
    const api = new sst.aws.ApiGatewayV2('MyApi');
    api.route('POST /translate', {
      handler: 'src/handlers/translate.main',
    });
  },
});
