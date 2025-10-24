const { withAndroidManifest } = require('@expo/config-plugins');

const withETHLinkWidget = (config) => {
  return withAndroidManifest(config, (config) => {
    const androidManifest = config.modResults;
    
    // Add widget provider
    const widgetProvider = {
      $: {
        'android:name': 'com.ethlink.widget.ETHLinkWidgetProvider',
        'android:exported': 'false'
      },
      'intent-filter': [
        {
          action: [
            {
              $: {
                'android:name': 'android.appwidget.action.APPWIDGET_UPDATE'
              }
            }
          ]
        }
      ],
      'meta-data': [
        {
          $: {
            'android:name': 'android.appwidget.provider',
            'android:resource': '@xml/eth_link_widget_info'
          }
        }
      ]
    };
    
    // Add configuration activity
    const configActivity = {
      $: {
        'android:name': 'com.ethlink.widget.ETHLinkWidgetConfigActivity',
        'android:exported': 'false'
      },
      'intent-filter': [
        {
          action: [
            {
              $: {
                'android:name': 'android.appwidget.action.APPWIDGET_CONFIGURE'
              }
            }
          ]
        }
      ]
    };
    
    // Add to application
    const application = androidManifest.manifest.application[0];
    
    // Add receiver for widget provider
    if (!application.receiver) {
      application.receiver = [];
    }
    application.receiver.push(widgetProvider);
    
    // Add activity for configuration
    if (!application.activity) {
      application.activity = [];
    }
    application.activity.push(configActivity);
    
    return config;
  });
};

module.exports = withETHLinkWidget;