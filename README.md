![Logo](admin/ham-template.png)
# ioBroker Template adapter based on homebridge-template
![Number of Installations](http://iobroker.live/badges/ham-template-installed.svg) ![Number of Installations](http://iobroker.live/badges/ham-template-stable.svg) =================

## Template homebridge plugin adapter

After the renaming from [this](https://github.com/ioBroker/ioBroker.template#steps) is executed,
you can update package.json with "dependencies" write valid name and version of homebridge module.

The template uses the plugin [homebridge-seasons](https://www.npmjs.com/package/homebridge-seasons) as example. `homebridge-template` in this README is a placeholder, replace it by the name of your plugin.

And then extend the config for homebridge in io-package.json at "wrapperConfig".

The attribute `characteristicPollingInterval` in io-package.json is the interval in seconds in which the adapter reads all values. The example plugin needs it, because it calculates the season only when the value is read. Set it to 0 and `dataSource` to `push` if your plugin reports changes itself.

Then adapt the settings dialog in `admin/jsonConfig.json` and its translations in `admin/i18n`. Attributes like `wrapperConfig.platforms.0.hemisphere` change the configuration of the plugin directly.

Last step is to replace the ID in `test/integrationAdapter.js` by a state of the plugin.

The plugin must support Homebridge 2.

## Description
This adapter is based on homebridge-template plugin.

Read more about it here https://www.npmjs.com/package/homebridge-template

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
- (@Apollon77) BREAKING: Node.js 22 (>= 22.20), 24 or 26 is required, also js-controller >= 6.0.11 and Admin >= 7.6.17
- (@Apollon77) BREAKING: Homebridge 2 is used (adapter ham 6)
- (@Apollon77) The settings dialog uses JsonConfig

### 0.0.1 (@@date@@)
* (@@Author@@) initial commit

## License
The MIT License (MIT)

Copyright (c) 2022 @@Author@@ <@@email@@>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
