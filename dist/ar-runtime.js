(() => {
  // dist/ar-policy.js
  function cubePose(cube) {
    return { x: Number(cube.x) || 0, y: (Number(cube.height) || 0.1) * (Number(cube.scale) || 1) / 2 + (Number(cube.y) || 0), z: Number(cube.z) || 0, ry: Number(cube.ry) || 0 };
  }

  // dist/ar-driver.js
  (() => {
    let settings, scene, entity, patternUrl, rotationFrame = 0, stopped = false, tracking = false, motionFrame = 0, motionTime = 0, lastMotionTime = 0;
    const status = (message) => {
      document.getElementById("status").textContent = message;
      parent.postMessage({ type: "ar-status", status: message }, location.origin);
    };
    function stop() {
      stopped = true;
      tracking = false;
      cancelAnimationFrame(motionFrame);
      cancelAnimationFrame(rotationFrame);
      document.querySelectorAll("video").forEach((video) => {
        video.srcObject?.getTracks().forEach((track) => track.stop());
        video.remove();
      });
      scene?.remove();
      scene = null;
      entity = null;
      if (patternUrl) {
        URL.revokeObjectURL(patternUrl);
        patternUrl = null;
      }
      status("Camera stopped");
    }
    function update() {
      if (!entity || !settings) return;
      if (settings.part < 2) {
        const c = settings.cube;
        for (const key of ["width", "height", "depth"]) entity.setAttribute(key, c[key]);
        entity.setAttribute("position", `${c.x || 0} ${c.height * c.scale / 2 + (c.y || 0)} ${c.z || 0}`);
        entity.setAttribute("rotation", `${c.rx} ${c.ry} ${c.rz}`);
        entity.setAttribute("scale", `${c.scale} ${c.scale} ${c.scale}`);
        entity.setAttribute("material", `color: ${c.color}; roughness: ${c.roughness}; metalness: ${c.metalness}; opacity: ${c.opacity}; transparent: true;`);
      } else {
        const t = settings.transform;
        entity.setAttribute("position", `${t.x || 0} ${t.y || 0} ${t.z || 0}`);
        entity.setAttribute("rotation", `${t.rx || 0} ${t.ry || 0} ${t.rz || 0}`);
        entity.setAttribute("scale", `${t.scale * (t.sx || 1)} ${t.scale * (t.sy || 1)} ${t.scale * (t.sz || 1)}`);
        entity.getObject3D("mesh")?.traverse((node) => {
          const override = settings.materialOverrides?.[node.userData.phantomId];
          if (!override || !node.material) return;
          for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
            if (override.color) material.color?.set(override.color);
            if (Number.isFinite(override.roughness)) material.roughness = override.roughness;
            if (Number.isFinite(override.metalness)) material.metalness = override.metalness;
            material.needsUpdate = true;
          }
        });
      }
    }
    function animateCube(now) {
      if (stopped || !tracking || settings.part !== 0) return;
      motionTime += Math.max(0, now - lastMotionTime) / 1e3;
      lastMotionTime = now;
      const c = settings.cube, pose = cubePose(c, motionTime);
      entity.setAttribute("position", `${pose.x} ${pose.y} ${pose.z}`);
      entity.setAttribute("rotation", `${c.rx || 0} ${pose.ry} ${c.rz || 0}`);
      motionFrame = requestAnimationFrame(animateCube);
    }
    function capture() {
      try {
        const video = document.querySelector("video"), canvas = scene?.canvas;
        if (!video?.videoWidth || !canvas) throw Error("Camera is not ready.");
        const c = document.createElement("canvas");
        c.width = canvas.width;
        c.height = canvas.height;
        const context = c.getContext("2d"), scale = Math.max(c.width / video.videoWidth, c.height / video.videoHeight), width = video.videoWidth * scale, height = video.videoHeight * scale;
        context.drawImage(video, (c.width - width) / 2, (c.height - height) / 2, width, height);
        context.drawImage(canvas, 0, 0);
        parent.postMessage({ type: "capture-result", url: c.toDataURL("image/png") }, location.origin);
      } catch (error) {
        status(error.message + " Use your device screenshot if needed.");
      }
    }
    function rotate(angle, duration) {
      if (!entity || !entity.object3D) return status("Wait for the furniture to load.");
      cancelAnimationFrame(rotationFrame);
      const object = entity.object3D, from = object.rotation.y, start = performance.now();
      const tick = (now) => {
        if (stopped || !entity) return;
        const progress = Math.min(1, (now - start) / (Math.max(0.1, Number(duration) || 1) * 1e3));
        object.rotation.y = from + Number(angle) * Math.PI / 180 * (progress * progress * (3 - 2 * progress));
        if (progress < 1) rotationFrame = requestAnimationFrame(tick);
        else {
          settings.transform.ry = object.rotation.y * 180 / Math.PI;
          parent.postMessage({ type: "ar-transform", ry: settings.transform.ry }, location.origin);
          status("Rotation complete \xB7 " + angle + "\xB0");
        }
      };
      rotationFrame = requestAnimationFrame(tick);
    }
    document.getElementById("stop").onclick = stop;
    window.addEventListener("pagehide", stop);
    window.addEventListener("camera-init", () => {
      if (!stopped) status("Camera ready \xB7 searching for your " + (settings?.marker || "project") + " marker\u2026");
    });
    window.addEventListener("camera-error", (event) => {
      const detail = event.detail?.error || event.detail || {}, reason = detail.name || detail.message || "";
      status(/denied|notallowed/i.test(String(reason)) ? "Camera access denied. Allow camera permission, then return to 3D and try again." : "Camera unavailable. Check camera permission, a connected camera, and HTTPS/localhost.");
    });
    window.addEventListener("message", (event) => {
      if (event.origin !== location.origin || event.source !== parent) return;
      const data = event.data;
      if (data.type === "stop") return stop();
      if (data.type === "capture") return capture();
      if (data.type === "update") {
        settings = data.settings;
        update();
        return;
      }
      if (data.type === "rotate") return rotate(data.angle, data.duration);
      if (data.type !== "phantom-ar" || scene) return;
      settings = data.settings;
      stopped = false;
      status("Camera starting \xB7 requesting permission\u2026");
      scene = document.createElement("a-scene");
      scene.setAttribute("embedded", "");
      scene.setAttribute("vr-mode-ui", "enabled: false");
      scene.setAttribute("xr-mode-ui", "enabled: false");
      scene.setAttribute("renderer", "alpha: true; preserveDrawingBuffer: true; antialias: true");
      scene.setAttribute("arjs", "sourceType: webcam; debugUIEnabled: false; patternRatio: 0.5; cameraParametersUrl: vendor/camera_para.dat;");
      const marker = document.createElement("a-marker");
      if (settings.marker === "custom") {
        patternUrl = URL.createObjectURL(new Blob([settings.pattern], { type: "text/plain" }));
        marker.setAttribute("type", "pattern");
        marker.setAttribute("url", patternUrl);
      } else {
        marker.setAttribute("type", "pattern");
        marker.setAttribute("url", settings.marker === "kanji" ? "vendor/kanji.patt" : "vendor/hiro.patt");
      }
      marker.setAttribute("size", String(settings.markerWidthMeters || 0.17));
      for (const [key, value] of Object.entries({ smooth: "true", smoothCount: "10", smoothTolerance: "0.01", smoothThreshold: "5" })) marker.setAttribute(key, value);
      entity = document.createElement(settings.part < 2 ? "a-box" : "a-entity");
      entity.setAttribute("id", "ar-object");
      if (settings.part >= 2) {
        entity.setAttribute("gltf-model", settings.model);
        entity.addEventListener("model-loaded", update);
        entity.addEventListener("model-error", () => status("The furniture could not load. Return to 3D and retry."));
      }
      update();
      marker.append(entity);
      marker.addEventListener("markerFound", () => {
        tracking = true;
        lastMotionTime = performance.now();
        cancelAnimationFrame(motionFrame);
        status(settings.part === 0 ? "Marker detected \xB7 static cube anchored" : "Marker detected \xB7 chair anchored to your selected marker");
      });
      marker.addEventListener("markerLost", () => {
        tracking = false;
        cancelAnimationFrame(motionFrame);
        status(settings.part === 0 ? "Marker lost \xB7 show the full border again" : "Marker lost \xB7 show the full border to restore the chair");
      });
      scene.append(marker);
      const light = document.createElement("a-entity");
      light.setAttribute("light", "type: ambient; intensity: 1.4");
      scene.append(light);
      const camera = document.createElement("a-entity");
      camera.setAttribute("camera", "");
      scene.append(camera);
      document.body.append(scene);
    });
  })();
})();
