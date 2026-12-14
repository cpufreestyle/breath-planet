import {XRDevice,metaQuest3} from "iwer";
window.device=new XRDevice(metaQuest3);
device.installRuntime({forceInstall:true});
