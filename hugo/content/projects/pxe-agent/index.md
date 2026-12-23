---
title: "One Go Program That Installs Servers Over the Network"
short: "Network boot provisioner"
date: 2024-01-01
weight: 30
cover: "boot-menu.png"
eyebrow: "Server provisioning"
summary: "netboot-provisioner boots a machine over the network, installs its operating system and hands it to Ansible to set up k3s."
tags: ["Go", "PXE", "DHCP", "Ansible"]
links:
  - name: "Source code"
    url: "https://github.com/motangpuar/netboot-provisioner"
---

{{< youtube url="https://www.youtube.com/watch?v=mv-q1fCPSGo" title="Network boot demo with a QEMU virtual machine" >}}

Tools for installing bare metal servers often assume one Linux distribution, or need more machinery than a
small cluster has use for. netboot-provisioner covers the narrow case with one Go binary and a CSV file
that lists the machines.

## How an install runs

1. The machine powers on and asks for an address over DHCP.
2. The built-in DHCP server looks the machine up in the inventory and answers.
3. TFTP sends the bootloader. Legacy BIOS and UEFI both work.
4. HTTP sends the kernel and the install configuration for that machine, such as kickstart or preseed.
5. The operating system installs unattended.
6. A systemd service that runs once reports back with the MAC address of the machine.
7. The provisioner switches the machine to boot from its local disk and starts an Ansible playbook that
   installs k3s.

## Adding machines

The inventory is a CSV file. The provisioner watches the file and reloads it after each change. New
machines can also register over HTTP with their MAC address, IP address and operating system type.
